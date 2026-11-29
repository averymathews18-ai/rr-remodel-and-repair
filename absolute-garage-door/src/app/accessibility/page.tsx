import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { LegalPage, LegalSection } from "@/components/LegalPage";

export const metadata = pageMeta({
  title: `Accessibility | ${site.shortName}`,
  description: `How the ${site.shortName} website is built to be usable by everyone, and how to reach us if any part of it gets in your way.`,
  path: "/accessibility/",
});

export default function Accessibility() {
  return (
    <LegalPage title="Accessibility" intro={`${site.legalEntity} wants everyone to be able to use this website.`}>
      <LegalSection heading="What we built toward">
        <p>
          This site was built toward the Web Content Accessibility Guidelines (WCAG) 2.1, level AA. In practice that
          means:
        </p>
        <ul>
          <li>Text is checked for contrast against the ground it sits on.</li>
          <li>Every link, button and form field works from a keyboard and shows a clear focus outline.</li>
          <li>Buttons and links are large enough to tap on a phone.</li>
          <li>Photographs that carry information have a text description.</li>
          <li>The small amount of motion on the site turns off if your device asks for reduced motion.</li>
          <li>Form fields have real labels, and errors are written out in words.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="If something gets in your way">
        <p>
          Tell us and we will fix it, and in the meantime we will help you directly. Call{" "}
          <a href={site.phoneHref}>{site.phoneDisplay}</a> or email <a href={`mailto:${site.email}`}>{site.email}</a>.
          You do not need this website to request an estimate. A phone call works equally well.
        </p>
      </LegalSection>

      <LegalSection heading="Known limits">
        <p>
          Some photographs came from a phone camera at a smaller size and may look soft on large screens. They are
          described in text. If you find a problem we have not listed, please let us know.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
