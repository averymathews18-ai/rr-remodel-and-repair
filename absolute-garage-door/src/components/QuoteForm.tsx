"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Mail, MessageSquareText } from "lucide-react";
import { site, sms } from "@/lib/site";
import { Nut } from "./ui/Nut";

type Status = "idle" | "sending" | "sent" | "failed";
type Errors = Partial<Record<"name" | "phone" | "email", string>>;
type Composed = { kind: "text" | "email"; url: string } | null;

/* The URL never changes while the form is on screen, so there is nothing to
   subscribe to. The server snapshot is "" so the static HTML and the first
   client render agree, then the real query string arrives. */
const noSubscribe = () => () => {};
const readNeed = () => new URLSearchParams(window.location.search).get("need") ?? "";
const noNeed = () => "";

const label = "mb-1.5 block text-[0.9375rem] font-bold text-ink";
const errText = "mt-1.5 text-sm font-semibold text-[#b3261e]";

/* The quote form. It has two honest ways to deliver, set by
   site.contact.formMode:

   "compose"   No server at all, which is what a static site on Vercel has.
               The form writes the request into the visitor's own text or
               email app and they press send there. Alex gets it on his
               phone like any other text. The page says plainly that
               nothing has been sent from here.

   "endpoint"  POSTs JSON to site.contact.formEndpoint (a CRM webhook, a
   "netlify"   form service) or to Netlify Forms. "Sent" appears only after
               a real 2xx; anything else tells the visitor it did not send
               and hands them the phone number. */
export function QuoteForm() {
  const { contact } = site;
  const compose = contact.formMode === "compose";
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [lastMessage, setLastMessage] = useState("");
  const [composed, setComposed] = useState<Composed>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLDivElement>(null);

  /* /contact/?need=<finder id> arrives with the service picked and the
     message started. The page stays a static file: the query is read in
     the browser, and the two fields remount once with their seeded values. */
  const need = useSyncExternalStore(noSubscribe, readNeed, noNeed);
  const seed = need ? contact.needs[need] : undefined;

  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);
  useEffect(() => {
    if (composed) noteRef.current?.focus();
  }, [composed]);

  function validate(fd: FormData, needPhone: boolean): Errors {
    const e: Errors = {};
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").replace(/\D/g, "");
    const email = String(fd.get("email") || "").trim();
    if (name.length < 2) e.name = "Please enter your name.";
    if (needPhone ? phone.length < 10 : phone.length > 0 && phone.length < 10) e.phone = "Please enter a phone number with area code.";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "That email doesn't look right.";
    return e;
  }

  function check(form: HTMLFormElement, needPhone: boolean): FormData | null {
    const fd = new FormData(form);
    const found = validate(fd, needPhone);
    setErrors(found);
    const first = (["name", "phone", "email"] as const).find((k) => found[k]);
    if (first) {
      form.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return null;
    }
    return fd;
  }

  /* compose: open the visitor's own app with the request written out */
  function composeTo(kind: "text" | "email") {
    const form = formRef.current;
    if (!form) return;
    const fd = check(form, false);
    if (!fd) return;
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const service = String(fd.get("service") || "").trim();
    const message = String(fd.get("message") || "").trim();
    let url: string;
    if (kind === "text") {
      const parts = [`Hi ${site.ownerFirst}, this is ${name}.`, service ? `I need: ${service}.` : "", message, phone ? `Best number: ${phone}.` : "", email ? `Email: ${email}.` : ""];
      url = sms(parts.filter(Boolean).join(" "));
    } else {
      const lines = [`Name: ${name}`, phone ? `Phone: ${phone}` : "", email ? `Email: ${email}` : "", service ? `Service: ${service}` : ""].filter(Boolean);
      url = `mailto:${site.email}?subject=${encodeURIComponent(`Quote request${service ? `: ${service}` : ""}`)}&body=${encodeURIComponent([...lines, "", message].join("\n"))}`;
    }
    setComposed({ kind, url });
    window.location.href = url;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (compose) {
      composeTo(site.textEnabled ? "text" : "email");
      return;
    }
    const form = ev.currentTarget;
    const fd = check(form, true);
    if (!fd) return;
    setLastMessage(String(fd.get("message") || ""));
    setStatus("sending");
    try {
      let res: Response;
      if (contact.formMode === "netlify") {
        const body = new URLSearchParams();
        fd.forEach((v, k) => body.append(k, String(v)));
        res = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body.toString() });
      } else if (contact.formMode === "endpoint" && contact.formEndpoint) {
        res = await fetch(contact.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(Object.fromEntries(fd.entries())),
        });
      } else {
        throw new Error("Form delivery is not connected");
      }
      if (!res.ok) throw new Error(`Form host returned ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="band-white p-6 outline-none sm:p-9">
        <p className="t-h3 flex items-center gap-3 text-2xl text-ink">
          <Nut className="text-[0.9em]" />
          Got it.
        </p>
        <p className="mt-3 text-[1.0625rem] leading-relaxed">
          {site.ownerFirst} will call or text you back. If the door is stuck open or you can&apos;t get your car out, call{" "}
          <a className="font-bold text-ink underline underline-offset-4" href={site.phoneHref}>
            {site.phoneDisplay}
          </a>{" "}
          now.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="link-go mt-4 text-ink">
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      name={contact.formName}
      method="POST"
      {...(contact.formMode === "netlify" ? { "data-netlify": "true", "netlify-honeypot": "bot-field" } : {})}
      onSubmit={onSubmit}
      noValidate
      className="card band-white p-5 sm:p-9"
    >
      {contact.formMode === "netlify" ? (
        <>
          <input type="hidden" name="form-name" value={contact.formName} />
          <p hidden>
            <label>
              Leave this field empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>
        </>
      ) : null}

      <div className="grid gap-5">
        <div>
          <label htmlFor="q-name" className={label}>Full name</label>
          <input
            id="q-name" name="name" type="text" autoComplete="name" required
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "q-name-err" : undefined}
            className="field"
          />
          {errors.name ? <p id="q-name-err" role="alert" className={errText}>{errors.name}</p> : null}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="q-phone" className={label}>
              Phone number {compose ? <span className="font-normal text-graphite">(optional)</span> : null}
            </label>
            <input
              id="q-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required={!compose}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={errors.phone ? "q-phone-err" : undefined}
              className="field"
            />
            {errors.phone ? <p id="q-phone-err" role="alert" className={errText}>{errors.phone}</p> : null}
          </div>
          <div>
            <label htmlFor="q-email" className={label}>
              Email <span className="font-normal text-graphite">(optional)</span>
            </label>
            <input
              id="q-email" name="email" type="email" autoComplete="email"
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? "q-email-err" : undefined}
              className="field"
            />
            {errors.email ? <p id="q-email-err" role="alert" className={errText}>{errors.email}</p> : null}
          </div>
        </div>

        <div>
          <label htmlFor="q-service" className={label}>Service needed</label>
          <select key={`service-${need}`} id="q-service" name="service" defaultValue={seed?.service ?? ""} className="field">
            <option value="">Choose one</option>
            {contact.services.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="q-message" className={label}>Tell us about your door</label>
          <textarea
            key={`message-${need}`}
            id="q-message" name="message" rows={4} defaultValue={seed?.message ?? ""}
            className="field resize-y"
          />
        </div>

        {compose ? (
          <>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              {site.textEnabled ? (
                <button type="button" onClick={() => composeTo("text")} className="btn-quote sm:ml-2">
                  <MessageSquareText aria-hidden size={18} strokeWidth={2.4} />
                  Text it to {site.ownerFirst}
                  <Nut go />
                </button>
              ) : null}
              <button type="button" onClick={() => composeTo("email")} className={site.textEnabled ? "btn-line" : "btn-quote sm:ml-2"}>
                <Mail aria-hidden size={18} strokeWidth={2.4} />
                {site.textEnabled ? "Email it instead" : `Email it to ${site.ownerFirst}`}
              </button>
            </div>
            <p className="text-sm leading-relaxed text-graphite">
              This opens your own {site.textEnabled ? "messages or email" : "email"} app with your request written out. You press send
              there. Free quote. See our{" "}
              <Link prefetch={false} href="/privacy/" className="font-semibold text-ink underline underline-offset-4">privacy policy</Link>.
            </p>
            {composed ? (
              <div ref={noteRef} tabIndex={-1} role="status" className="border-l-4 border-ink bg-paper p-4 text-ink outline-none">
                <p className="font-bold">
                  Your {composed.kind === "text" ? "messages" : "email"} app should be open with your request written out. Press send there.
                </p>
                <p className="mt-1.5">
                  Nothing has been sent from this page.{" "}
                  <a className="font-semibold underline underline-offset-4" href={composed.url}>
                    Didn&apos;t open? Tap here
                  </a>
                  , or call{" "}
                  <a className="font-semibold underline underline-offset-4" href={site.phoneHref}>{site.phoneDisplay}</a>.
                </p>
              </div>
            ) : null}
          </>
        ) : (
          <>
            {/* TCPA: express, written, unbundled, never pre-ticked, and right
                beside the control that sends the request. */}
            <label className="flex items-start gap-3 text-sm leading-relaxed text-slate">
              <input type="checkbox" name="smsConsent" value="yes" className="mt-0.5 h-5 w-5 shrink-0 accent-[#101316]" />
              <span>
                Text me about my quote. I agree that {site.legalEntity} may text me about this request at the number
                above. Message and data rates may apply. Reply STOP to opt out. Optional: we will still call or email you.
              </span>
            </label>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <button type="submit" disabled={status === "sending"} className="btn-quote sm:ml-2">
                {status === "sending" ? "Sending" : "Send my request"}
                <Nut go />
              </button>
              <p className="text-sm text-graphite">
                Free quote. See our{" "}
                <Link prefetch={false} href="/privacy/" className="font-semibold text-ink underline underline-offset-4">privacy policy</Link>.
              </p>
            </div>

            {status === "failed" ? (
              <p role="alert" className="border-l-4 border-[#b3261e] bg-paper p-4 font-semibold text-ink">
                That did not send from here. Please call{" "}
                <a className="underline underline-offset-4" href={site.phoneHref}>{site.phoneDisplay}</a>
                {site.textEnabled ? (
                  <>
                    {" "}or{" "}
                    <a className="underline underline-offset-4" href={sms(lastMessage || site.cta.textBody)}>text {site.ownerFirst}</a>
                  </>
                ) : null}
                {" "}instead.
              </p>
            ) : null}
          </>
        )}
      </div>
    </form>
  );
}
