import { buildMetadata } from "@/lib/seo";
import { CtaBand, PageHero } from "@/components/site/page-parts";
import { ReviewBrowser } from "@/components/site/review-browser";
import { site } from "@/config/site";

export const metadata = buildMetadata({
  title: "Customer Reviews",
  description: `Sample customer reviews for ${site.name}, a fictional lawn care company.`,
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Reviews", path: "/reviews" }]}
        job="spring"
        title="What customers would tell you"
        lead="Sample reviews written for this demo. Green Leaf is a fictional company, so none of these are real customers or Google reviews."
      />
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ReviewBrowser />
        </div>
      </section>
      <CtaBand title="Ready for a lawn you like looking at?" />
    </>
  );
}
