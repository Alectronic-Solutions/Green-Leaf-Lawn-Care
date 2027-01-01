import Image from "next/image";
import Link from "next/link";
import { formatFrom, type Service } from "@/content/services";
import type { City } from "@/content/cities";
import { getCity } from "@/content/cities";
import { getService } from "@/content/services";
import { type Review } from "@/content/reviews";
import { cn } from "@/lib/utils";

/** Services as a ruled list: picture, what it is, where the price starts. */
export function ServiceRows({ services, className }: { services: Service[]; className?: string }) {
  return (
    <ul className={cn("border-b-2 border-forest-700", className)}>
      {services.map((service) => (
        <li key={service.slug} className="border-t-2 border-forest-700">
          <Link href={`/services/${service.slug}`} className="group grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 min-[375px]:grid-cols-[6.5rem_minmax(0,1fr)] min-[375px]:gap-x-5 gap-y-2 py-5 sm:grid-cols-[11rem_1fr_auto] sm:items-center sm:gap-x-8">
            <span className="relative row-span-2 aspect-4/3 overflow-hidden sm:row-span-1">
              <Image src={service.image} alt="" fill sizes="(min-width: 640px) 176px, 104px" className="object-cover" />
            </span>
            <span>
              <span className="font-display block text-xl font-extrabold leading-snug underline-offset-4 group-hover:underline sm:text-2xl">{service.name}</span>
              <span className="measure mt-1.5 block leading-relaxed text-muted-foreground">{service.summary}</span>
            </span>
            <span className="text-lg font-semibold text-primary nowrap sm:text-right">From {formatFrom(service)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function CityCard({ city, className }: { city: City; className?: string }) {
  return (
    <Link href={`/service-areas/${city.slug}`} className={cn("group block border-t border-forest-700/40 py-3.5", className)}>
      <span className="block text-lg font-semibold underline-offset-4 group-hover:underline">{city.name}</span>
      <span className="block text-[15px] text-muted-foreground">{city.lawnNote}</span>
    </Link>
  );
}

export function ReviewCard({ review, className }: { review: Review; className?: string }) {
  const city = getCity(review.city);
  const service = getService(review.service);
  return (
    <figure className={cn("border-t-2 border-forest-700 pt-5", className)}>
      <blockquote className="text-lg leading-relaxed">
        “{review.text}”
      </blockquote>
      <figcaption className="mt-3">
        <span className="min-w-0">
          <span className="block text-sm font-semibold">{review.name}</span>
          <span className="block text-sm text-muted-foreground">
            Sample review{city ? `, ${city.name}` : ""}
            {service ? `, ${service.short.charAt(0).toUpperCase() + service.short.slice(1)}` : ""}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
