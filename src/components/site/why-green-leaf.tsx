import { features } from "@/content/company";
import { site } from "@/config/site";

export function WhyGreenLeaf() {
  return (
    <section id="why-us" className="scroll-mt-20 bg-cream-deep py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20 lg:px-8">
        <div>
          <h2 className="font-display max-w-[16ch] text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-[2.75rem]">
            What you can hold us to
          </h2>
          <p className="measure mt-5 text-lg leading-relaxed text-muted-foreground">
            We live here, we mow here, and we have been doing it since {site.foundedYear}.
          </p>
        </div>
        <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {features.map((f) => (
            <div key={f.title} className="border-t-2 border-forest-700 pt-4">
              <dt className="text-lg font-semibold">{f.title}</dt>
              <dd className="mt-1.5 leading-relaxed text-muted-foreground">{f.desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
