import { buildMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import { LegalLayout } from "@/components/site/legal-layout";

export const metadata = buildMetadata({
  title: "Accessibility",
  description: `How the ${site.name} website works with keyboards, screen readers and zoom, and who to tell when it does not.`,
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <LegalLayout
      title="Accessibility"
      subtitle="How this site works for everyone, and who to tell when it does not."
      lastUpdated="December 31, 2026"
      path="/accessibility"
    >
      <h2>What we aim for</h2>
      <p>Anyone should be able to price a lawn and book a visit on this website. We build it to the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. We check it with automated tools, by keyboard alone and in high contrast mode. People who use a screen reader every day have not tested it yet.</p>
      <h2>How the site works</h2>
      <p>Every page can be used with a keyboard alone. Text keeps strong contrast and can be enlarged to 200 percent. Pictures that carry information are described in words, and form errors are written out next to the field. If your device is set to reduce motion, the photos at the top of the page hold still.</p>
      <h2>What still falls short</h2>
      <p>The lot size slider can be moved with the arrow keys and reads out its value and price. The chat assistant writes its own answers and can get things wrong. Everything it knows is also on the pages, so you never need it.</p>
      <h2>When we come to you</h2>
      <p>If you can&apos;t get to the door or move things off the lawn, tell us and the crew will handle it. We can text you before we arrive.</p>
      <h2>Tell us</h2>
      <p>If something on this site gets in your way, email {site.email} or call {site.phone.display}. Tell us the page and what you were trying to do, and we will give you the same information another way while we fix it.</p>
    </LegalLayout>
  );
}
