import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { LegalPage, LegalSection } from "@/components/LegalPage";

export const metadata = pageMeta({
  title: `Privacy Policy | ${site.shortName}`,
  description: `What ${site.shortName} collects when you request an estimate, how it is used and how to have it deleted. This site sets no cookies and runs no tracking.`,
  path: "/privacy/",
});

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" intro={`How ${site.legalEntity} handles information from this website.`}>
      <LegalSection heading="The short version">
        <p>
          We do not run analytics, advertising pixels or tracking of any kind on this site. It sets no cookies. The only
          information we receive is what you choose to send us yourself, and we use it only to get back to you about
          your door. We do not sell it.
        </p>
      </LegalSection>

      <LegalSection heading="Who we are">
        <p>
          {site.legalEntity} is a garage door company based in {site.town}, serving {site.areaLong}. You can reach us
          at <a href={site.phoneHref}>{site.phoneDisplay}</a> or <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </LegalSection>

      <LegalSection heading="What the estimate request form does">
        {site.contact.formMode === "compose" ? (
          <>
            <p>
              The estimate request form on this site does not send anything to us and does not store anything. It writes your
              request into your own text message or email app. Nothing leaves your phone or computer until you press
              send there.
            </p>
            <p>
              When you do send it, we receive what any text or email carries: your number or email address, your name
              and the message you wrote. We ask for these so we can understand the job and call, text or email you
              back about it.
            </p>
          </>
        ) : (
          <>
            <p>
              If you send a request through the form, we receive your name, your phone number, your email address if
              you give one, the service you picked and the message you wrote. We ask for these so we can understand
              the job and call, text or email you back about it.
            </p>
            <p>
              The form is delivered to us by a form-handling service that processes it on our behalf. We do not run
              the form through any advertising or lead-selling service.
            </p>
          </>
        )}
        <p>
          Tapping a Call or Text button opens your own phone or messaging app. Nothing is sent to us until you place
          the call or send the message yourself.
        </p>
      </LegalSection>

      <LegalSection heading="How we use it, and what we never do">
        <p>
          We use what you send to answer your request, prepare an estimate and carry out work you hire us for. We do not
          sell your information, rent it or share it with advertisers. We may share the part a supplier or manufacturer
          needs in order to supply your door or honor a warranty.
        </p>
        <p>
          If you text us, or give us your number and ask us to text you, we use it only to reach you about your own
          request. You can stop that at any time by replying STOP to a text, or by calling or emailing us.
        </p>
      </LegalSection>

      <LegalSection heading="Cookies and tracking">
        <p>
          This site sets no cookies and loads no analytics, advertising or social media scripts. The fonts are served
          from this website itself, not from a third party. The site is hosted by Vercel. Like any host, they keep
          standard server logs, such as the time of a visit and the address a request came from, for security and to
          keep the site running.
        </p>
      </LegalSection>

      <LegalSection heading="How long we keep it">
        <p>
          We keep estimate requests for as long as we need them to do the work and to keep ordinary business records.
          Ask and we will delete yours, unless the law requires us to keep it.
        </p>
      </LegalSection>

      <LegalSection heading="Your choices">
        <p>
          You can ask us what we hold about you, ask us to correct it, or ask us to delete it. Call{" "}
          <a href={site.phoneHref}>{site.phoneDisplay}</a> or email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </LegalSection>

      <LegalSection heading="Children">
        <p>This site is for adults arranging work on a home or business. We do not knowingly collect information from children under 13.</p>
      </LegalSection>

      <LegalSection heading="Changes">
        <p>If this policy changes, the new version goes on this page with a new date at the top.</p>
      </LegalSection>
    </LegalPage>
  );
}
