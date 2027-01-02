import type { Icon3DName } from "@/components/site/icon-3d";

export type Season = "spring" | "summer" | "fall" | "winter";

export type PriceUnit = "visit" | "treatment" | "flat";

export type Service = {
  slug: string;
  name: string;
  /** Short label for menus and the quote form's summary line. */
  short: string;
  icon: Icon3DName;
  image: string;
  imageAlt: string;
  price: { from: number; unit: PriceUnit };
  seasons: Season[];
  summary: string;
  intro: string[];
  included: string[];
  process: { title: string; desc: string }[];
  pricingFactors: string[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const unitLabel: Record<PriceUnit, string> = {
  visit: "/ visit",
  treatment: "/ treatment",
  flat: "flat",
};

export function formatFrom(s: Pick<Service, "price">) {
  return `$${s.price.from} ${unitLabel[s.price.unit]}`;
}

export const services: Service[] = [
  {
    slug: "lawn-mowing",
    name: "Lawn Mowing & Edging",
    short: "Lawn mowing",
    icon: "tractor",
    image: "/images/gallery-2.webp",
    imageAlt: "A freshly mowed front lawn with crisp edging along the sidewalk",
    price: { from: 45, unit: "visit" },
    seasons: ["spring", "summer", "fall"],
    summary:
      "Weekly or bi-weekly mowing at the right height for the weather, with edging and cleanup on every visit.",
    intro: [
      "Most lawns around Lodi are tall fescue, which does best at 3 to 3.5 inches. Cut it shorter and it burns out in July. Let it run long and it mats down and invites disease.",
      "Our crews set the deck for your grass and the week's weather, edge every hard surface, and blow the clippings off your drive and walks before they leave. Same crew, same day, every week.",
    ],
    included: [
      "Mowing at 3 to 3.5 inches, adjusted for heat and drought",
      "String trimming around beds, trees, fences and sprinkler heads",
      "Hard edging along driveways, walks and curbs",
      "Clippings blown clear of every hard surface",
      "Mowing direction rotated each visit so the turf stands upright",
      "A text when the crew is on the way and when they finish",
    ],
    process: [
      { title: "Walk the property", desc: "On the first visit the crew lead notes gates, pets, sprinkler heads and any soft spots to avoid." },
      { title: "Set the schedule", desc: "You get a fixed day of the week. Rain delays roll to the next dry day, never skipped." },
      { title: "Mow, trim, edge, clean", desc: "The same two-person crew handles every step, so nothing gets missed between handoffs." },
    ],
    pricingFactors: [
      "Lot size and how much of it is turf",
      "Slopes, fences and obstacles that need hand trimming",
      "Visit frequency: weekly saves 10%, bi-weekly saves 5%",
    ],
    faqs: [
      { q: "Do you bag clippings?", a: "Not by default. Mulched clippings return nitrogen to the soil. We bag on request, or on the first cut of the year when the grass is long." },
      { q: "What happens when it rains?", a: "We move your visit to the next dry day. Mowing wet turf tears the blades and ruts the soil, so we will not do it." },
      { q: "When does mowing season start and end?", a: "Weekly from March through October. From November to February the grass slows down, so most lawns only need a cut every two or three weeks." },
    ],
    related: ["fertilization", "aeration-overseeding", "spring-cleanup"],
  },
  {
    slug: "fertilization",
    name: "Fertilization & Weed Control",
    short: "Fertilization",
    icon: "seedling",
    image: "/images/hero.webp",
    imageAlt: "A thick, evenly green front lawn on a fertilization program",
    price: { from: 65, unit: "treatment" },
    seasons: ["spring", "summer", "fall"],
    summary:
      "A five-step feeding and weed control program timed to the Central Valley's two growing seasons.",
    intro: [
      "Valley lawns grow hard in spring and again in fall, and spend the summer just hanging on. So timing matters more than product. Our program starts with pre-emergent crabgrass control in February and ends with a November feeding that keeps the color up through the fog.",
      "Every application is made by a licensed applicator, with re-entry times on your visit text so kids and pets can get back on the grass when it is safe.",
    ],
    included: [
      "February: slow-release feed plus crabgrass pre-emergent",
      "April: feed plus spot treatment for dandelions and clover",
      "June: light, heat-safe feed and a check for dry spots",
      "September: recovery feed ahead of aeration and seeding",
      "November: last feed for winter color and an early green-up",
      "Free service calls between treatments if weeds come back",
    ],
    process: [
      { title: "Soil and turf check", desc: "We look at color, density and weed pressure, and note shade and slope areas that need a different rate." },
      { title: "Scheduled treatments", desc: "Five visits across the season, each timed to soil temperature, not a fixed calendar date." },
      { title: "Follow-up", desc: "If weeds are still there ten days after a treatment, we come back and spot treat at no charge." },
    ],
    pricingFactors: [
      "Square footage of turf, measured on the first visit",
      "Full program or individual treatments",
      "Add-ons such as grub control or iron for extra color",
    ],
    faqs: [
      { q: "Is it safe for kids and pets?", a: "Yes, once the product has dried, usually about an hour. We text you the re-entry time after every visit." },
      { q: "Will you set my sprinkler timer?", a: "Yes. We set it to your city's watering days and change it with the seasons. Most of the brown lawns we see in August have a sprinkler problem, not a feeding problem." },
      { q: "Can I buy a single treatment?", a: "Yes. Most customers take the full program because the timing builds on itself, but single treatments are available." },
    ],
    related: ["aeration-overseeding", "lawn-mowing", "spring-cleanup"],
  },
  {
    slug: "aeration-overseeding",
    name: "Aeration & Overseeding",
    short: "Aeration and overseeding",
    icon: "herb",
    image: "/images/transformation-after.webp",
    imageAlt: "A thick, even lawn six weeks after core aeration and overseeding",
    price: { from: 180, unit: "flat" },
    seasons: ["spring", "fall"],
    summary:
      "Core aeration to relieve compacted soil, paired with tall fescue seed for a thicker lawn.",
    intro: [
      "Valley soil packs down hard, whether it is the sandy loam around Lodi or the heavy clay toward Stockton. Roots cannot get air or water, and the lawn thins out no matter how much you feed it.",
      "Core aeration pulls thousands of small plugs to open the soil back up. We overseed right behind it, so new seed lands in the holes where it has the best chance to root. Mid-September through October is the best window.",
    ],
    included: [
      "Sprinkler heads and utilities flagged before we start",
      "Two-direction core aeration across all turf areas",
      "Turf-type tall fescue seed blend that holds up to Valley heat",
      "Starter fertilizer to push new root growth",
      "Written watering instructions for the first three weeks",
    ],
    process: [
      { title: "Mark the property", desc: "We flag sprinkler heads, shallow lines and invisible dog fences so nothing gets damaged." },
      { title: "Aerate and seed", desc: "Two passes with a core aerator, then seed and starter fertilizer on the same visit." },
      { title: "Water and watch", desc: "You water lightly every day for two to three weeks. We check germination on the next visit." },
    ],
    pricingFactors: [
      "Lot size",
      "Seed rate: overseeding thin areas or a full renovation",
      "Whether aeration is added to an existing program",
    ],
    faqs: [
      { q: "Should I aerate in spring or fall?", a: "Fall is best. The soil is warm, the air is cool, and weeds are slowing down, so new seed does not have to compete. Spring aeration works if you skip the crabgrass pre-emergent, but new seed then has to survive a 100 degree July." },
      { q: "What do I do with the plugs?", a: "Leave them. They break down in one to two weeks and return soil and microbes to the surface." },
      { q: "How often should I aerate?", a: "Once a year for clay soil and busy back yards. Lawns on Lodi's sandy loam can usually go every other year." },
    ],
    related: ["fertilization", "lawn-mowing", "leaf-removal"],
  },
  {
    slug: "leaf-removal",
    name: "Fall Leaf Removal",
    short: "Leaf removal",
    icon: "fallen-leaf",
    image: "/images/fall.webp",
    imageAlt: "A man in a red shirt clearing leaves with a blower beside a house",
    price: { from: 90, unit: "visit" },
    seasons: ["fall"],
    summary:
      "Full-property leaf cleanup with hauling, scheduled around when your trees actually drop.",
    intro: [
      "A thick layer of wet leaves under weeks of tule fog smothers the grass and rots it. The lawn comes into spring matted and patchy.",
      "We time cleanups to your trees, not a fixed calendar. Chinese pistache drops weeks before valley oak, so most properties need two visits: one in mid-November and a final pass after the last drop.",
    ],
    included: [
      "Leaves cleared from turf, beds, and along fences",
      "Patios, side yards and gutter lines on request",
      "Leaves hauled away and composted",
      "One last mow once the leaves are off",
    ],
    process: [
      { title: "Schedule by tree type", desc: "We note which trees you have and plan visits around when they actually drop." },
      { title: "Blow, rake, and vacuum", desc: "Backpack blowers and a truck vacuum pick up everything, including leaves packed into beds." },
      { title: "Haul and compost", desc: "Nothing is left at the curb. Leaves go to a local compost site." },
    ],
    pricingFactors: [
      "Lot size and number of mature trees",
      "Number of visits in the season",
      "Bed and gutter cleanout add-ons",
    ],
    faqs: [
      { q: "Can you mulch the leaves into the lawn instead?", a: "Yes, for light leaf cover. Mulching a thin layer feeds the soil. Heavy cover has to be removed." },
      { q: "When should I book?", a: "Book by mid-October. The weeks around Thanksgiving fill fast." },
    ],
    related: ["aeration-overseeding", "lawn-mowing", "storm-cleanup"],
  },
  {
    slug: "spring-cleanup",
    name: "Spring Cleanup",
    short: "Spring cleanup",
    icon: "broom",
    image: "/images/gallery-1.webp",
    imageAlt: "A landscaped backyard with clean beds and green turf after spring cleanup",
    price: { from: 120, unit: "flat" },
    seasons: ["spring"],
    summary:
      "Debris removal, bed edging, winter weeds pulled, and the first weekly cut in one visit.",
    intro: [
      "After a winter of rain and fog, most lawns are soggy, littered with branches, and full of winter weeds. A thorough cleanup lets sunlight and air reach the crown of the grass so it greens up weeks sooner.",
      "We do it all in one visit and finish with the first mow, so your lawn goes into the season clean and even.",
    ],
    included: [
      "Branches, sticks and winter debris cleared and hauled",
      "Winter weeds pulled before they go to seed",
      "Beds cleaned out and re-edged with a crisp line",
      "Perennials and ornamental grasses cut back",
      "The first weekly cut of the year",
    ],
    process: [
      { title: "Look over the yard", desc: "We flag bare spots, broken sprinkler heads and gopher mounds, and tell you what needs fixing first." },
      { title: "Clean and edge", desc: "Debris out, beds edged, perennials cut back, everything hauled away." },
      { title: "First mow", desc: "A clean first cut that sets the height for the season." },
    ],
    pricingFactors: [
      "Lot size and amount of debris",
      "Number and size of beds",
      "Haul-away volume",
    ],
    faqs: [
      { q: "When do spring cleanups start?", a: "As soon as the ground is firm, usually mid-February to early March. Working on soggy ground does more harm than good." },
      { q: "Do you deal with gophers?", a: "We level the mounds and reseed the bare spots. Trapping takes its own license, so we will point you to someone who does it." },
    ],
    related: ["lawn-mowing", "fertilization", "aeration-overseeding"],
  },
  {
    slug: "storm-cleanup",
    name: "Winter Storm Cleanup",
    short: "Storm cleanup",
    icon: "tree",
    image: "/images/winter.webp",
    imageAlt: "Steady rain falling on garden beds and a paved drive",
    price: { from: 60, unit: "visit" },
    seasons: ["winter"],
    summary:
      "Fallen limbs, blown leaves and clogged yard drains cleared after winter wind and rain.",
    intro: [
      "Most of the Valley's rain lands between November and March, often with wind behind it. Seasonal customers get priority routing, so we are usually out the first dry morning after a storm.",
      "We clear what came down, open the drains so water moves off the lawn, and look for the next problem before the next storm finds it.",
    ],
    included: [
      "Fallen branches cut up and hauled away",
      "Leaves and debris off the lawn, drive and walks",
      "Yard drains and swales cleared so water can leave",
      "Loose stakes, ties and fence-line debris put right",
      "A text with photos of anything that needs a tree company",
    ],
    process: [
      { title: "Walk the yard in fall", desc: "We find the drains, the low spots and the limbs most likely to come down." },
      { title: "Go out after the storm", desc: "Seasonal customers are on the list already. You get a text when your yard is done." },
      { title: "Let it dry", desc: "We stay off soggy turf. If the lawn is too wet, we clear the hard surfaces first and come back." },
    ],
    pricingFactors: [
      "Size of the yard and how much came down",
      "Seasonal plan or per visit",
      "Haul-away volume",
    ],
    faqs: [
      { q: "Do you take down trees?", a: "No. We handle limbs on the ground that one person can lift with a saw in hand. Anything still hanging, or near a power line, needs a licensed tree company or the utility." },
      { q: "My lawn is under water. What should I do?", a: "Stay off it and check that the drain is clear. Grass can take a couple of days of standing water. If it sits longer, call us and we will look at where it should be going." },
    ],
    related: ["leaf-removal", "spring-cleanup", "lawn-mowing"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

// The four-season calendar on /services. Each row links to the service page
// that covers it.
export const seasons: {
  key: Season;
  label: string;
  months: string;
  icon: Icon3DName;
  image: string;
  blurb: string;
  items: { name: string; desc: string; from: string; service: string }[];
}[] = [
  {
    key: "spring",
    label: "Spring",
    months: "Mar to May",
    icon: "seedling",
    image: "/images/grass-texture.webp",
    blurb: "Cleanup, feeding and weekly mowing while the grass is growing its fastest.",
    items: [
      { name: "Spring Cleanup", desc: "Debris out, beds edged, and the first cut of the season.", from: "$120", service: "spring-cleanup" },
      { name: "April Feeding", desc: "Feed plus spot treatment for dandelions and clover.", from: "$65", service: "fertilization" },
      { name: "Spring Aeration", desc: "Relieves winter compaction. Best paired with a seed-safe feed.", from: "$180", service: "aeration-overseeding" },
      { name: "Weekly Mowing Starts", desc: "Early March, once the grass is actively growing.", from: "$45 / visit", service: "lawn-mowing" },
    ],
  },
  {
    key: "summer",
    label: "Summer",
    months: "Jun to Aug",
    icon: "sun",
    image: "/images/summer.webp",
    blurb: "Mowing at the right height, heat-safe feeding, and targeted weed control.",
    items: [
      { name: "Weekly Mowing & Edging", desc: "Raised to 3.5 inches in July heat so the turf stays green.", from: "$45 / visit", service: "lawn-mowing" },
      { name: "Summer Feeding", desc: "A slow, heat-safe formula that holds color without burning.", from: "$65", service: "fertilization" },
      { name: "Grub Prevention", desc: "Stops beetle grubs before they eat the roots.", from: "$75", service: "fertilization" },
      { name: "Spot Weed Control", desc: "Spurge, nutsedge and clover. No blanket spraying.", from: "$55", service: "fertilization" },
    ],
  },
  {
    key: "fall",
    label: "Fall",
    months: "Sep to Nov",
    icon: "fallen-leaf",
    image: "/images/fall.webp",
    blurb: "The season that decides next year's lawn. Aeration, seed, and a last feeding.",
    items: [
      { name: "Aeration & Overseeding", desc: "The single best thing you can do for a thicker lawn next year.", from: "$180", service: "aeration-overseeding" },
      { name: "Leaf Removal", desc: "Timed to your trees, with hauling included.", from: "$90 / visit", service: "leaf-removal" },
      { name: "November Feeding", desc: "Holds the color through the fog and wakes the lawn up early.", from: "$70", service: "fertilization" },
      { name: "Sprinkler Turn-Down", desc: "We cut the timer back as the days cool, so you stop paying to water wet ground.", from: "$50", service: "lawn-mowing" },
    ],
  },
  {
    key: "winter",
    label: "Winter",
    months: "Dec to Feb",
    icon: "droplet",
    image: "/images/winter.webp",
    blurb: "Storm cleanup, a slower mowing schedule, and crabgrass stopped before it starts.",
    items: [
      { name: "Storm Cleanup", desc: "Limbs, leaves and clogged drains, cleared after wind and rain.", from: "$60 / visit", service: "storm-cleanup" },
      { name: "Seasonal Storm Plan", desc: "November through March with priority routing.", from: "$280 / season", service: "storm-cleanup" },
      { name: "Winter Mowing", desc: "Every two or three weeks while the grass is slow.", from: "$45 / visit", service: "lawn-mowing" },
      { name: "Crabgrass Pre-Emergent", desc: "Goes down in February, before the soil warms up.", from: "$65", service: "fertilization" },
    ],
  },
];
