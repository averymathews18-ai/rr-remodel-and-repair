"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { site, sms } from "@/lib/site";
import { Nut } from "./ui/Nut";

type Status = "idle" | "sending" | "sent" | "failed";

/* The URL never changes while the form is on screen, so there is nothing to
   subscribe to. The server snapshot is "" so the static HTML and the first
   client render agree, then the real query string arrives. */
const noSubscribe = () => () => {};
const readNeed = () => new URLSearchParams(window.location.search).get("need") ?? "";
const noNeed = () => "";
type Errors = Partial<Record<"name" | "phone" | "email", string>>;

const label = "mb-1.5 block text-[0.9375rem] font-bold text-ink";

/* The quote form.

   Delivery is Netlify Forms: a urlencoded POST back to the site, which
   Netlify accepts only because the same form is present in the built HTML
   (data-netlify + the hidden form-name below).

   It never pretends. If the POST does not come back OK, on a preview host
   or with the network down, the visitor is told plainly and handed the
   phone number. "Sent" appears only after a real 2xx. */
export function QuoteForm() {
  const { contact } = site;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [lastMessage, setLastMessage] = useState("");
  const doneRef = useRef<HTMLDivElement>(null);

  /* /contact/?need=<finder id> arrives with the service picked and the
     message started. The page stays a static file: the query is read in
     the browser, and the two fields remount once with their seeded values. */
  const need = useSyncExternalStore(noSubscribe, readNeed, noNeed);
  const seed = need ? contact.needs[need] : undefined;

  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);

  function validate(fd: FormData): Errors {
    const e: Errors = {};
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").replace(/\D/g, "");
    const email = String(fd.get("email") || "").trim();
    if (name.length < 2) e.name = "Please enter your name.";
    if (phone.length < 10) e.phone = "Please enter a phone number with area code.";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "That email doesn't look right.";
    return e;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const found = validate(fd);
    setErrors(found);
    const first = (["name", "phone", "email"] as const).find((k) => found[k]);
    if (first) {
      form.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setLastMessage(String(fd.get("message") || ""));
    setStatus("sending");
    try {
      if (contact.formMode !== "netlify") throw new Error("Form delivery is not connected");
      const body = new URLSearchParams();
      fd.forEach((v, k) => body.append(k, String(v)));
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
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
      name={contact.formName}
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={onSubmit}
      noValidate
      className="band-white p-5 sm:p-8"
    >
      <input type="hidden" name="form-name" value={contact.formName} />
      <p hidden>
        <label>
          Leave this field empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="grid gap-5">
        <div>
          <label htmlFor="q-name" className={label}>Full name</label>
          <input
            id="q-name" name="name" type="text" autoComplete="name" required
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "q-name-err" : undefined}
            className="field"
          />
          {errors.name ? <p id="q-name-err" role="alert" className="mt-1.5 text-sm font-semibold text-[#b3261e]">{errors.name}</p> : null}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="q-phone" className={label}>Phone number</label>
            <input
              id="q-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={errors.phone ? "q-phone-err" : undefined}
              className="field"
            />
            {errors.phone ? <p id="q-phone-err" role="alert" className="mt-1.5 text-sm font-semibold text-[#b3261e]">{errors.phone}</p> : null}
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
            {errors.email ? <p id="q-email-err" role="alert" className="mt-1.5 text-sm font-semibold text-[#b3261e]">{errors.email}</p> : null}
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
      </div>
    </form>
  );
}
