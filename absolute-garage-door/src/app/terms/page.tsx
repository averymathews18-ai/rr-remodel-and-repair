import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { LegalPage, LegalSection } from "@/components/LegalPage";

export const metadata = pageMeta({
  title: `Terms of Use | ${site.shortName}`,
  description: `The terms for using the ${site.shortName} website: what the site is for, how estimates work and the limits of the information on it.`,
  path: "/terms/",
});

export default function Terms() {
  return (
    <LegalPage title="Terms of Use" intro={`The terms for using this website, run by ${site.legalEntity}.`}>
      <LegalSection heading="What this site is for">
        <p>
          This website tells you what {site.legalEntity} does and gives you ways to reach us. Using it does not make you
          a customer and does not create a contract. Work begins only when you and we agree on an estimate.
        </p>
      </LegalSection>

      <LegalSection heading="Estimates">
        <p>
          Estimates are free. An estimate is based on what we can see and what you tell us. If the job turns out to be
          different once we are on site, we will tell you before doing more work.
        </p>
      </LegalSection>

      <LegalSection heading="The door guide is general information">
        <p>
          The &quot;What&apos;s your door doing?&quot; guide lists the usual causes of common problems. It is general
          information, not a diagnosis of your door and not a substitute for an inspection. Garage door springs and
          cables are under heavy tension and can cause serious injury. Do not try to adjust or repair them yourself.
        </p>
      </LegalSection>

      <LegalSection heading="Photos, reviews and names">
        <p>
          The photographs on this site show work done by {site.shortName}. The customer reviews are the words of the
          customers named, with the place each one was posted. Product and brand names such as Clopay, Hörmann, Garaga,
          LiftMaster and Chamberlain belong to their owners and are used only to say what we install and service.
        </p>
      </LegalSection>

      <LegalSection heading="Accuracy">
        <p>
          We work to keep this site correct and current. Services, products and availability can change. If something
          here matters to your decision, please confirm it with us by phone.
        </p>
      </LegalSection>

      <LegalSection heading="Limits">
        <p>
          This site is provided as it is. To the extent the law allows, {site.legalEntity} is not liable for loss that
          comes from relying on the general information on this website rather than on an inspection and an estimate.
          Nothing here limits any warranty or right you have under a signed agreement with us or under the law.
        </p>
      </LegalSection>

      <LegalSection heading="Governing law">
        <p>These terms are governed by the laws of the State of {site.legal.state}.</p>
      </LegalSection>

      <LegalSection heading="Contact">
        <p>
          Questions about these terms: <a href={site.phoneHref}>{site.phoneDisplay}</a> or{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
