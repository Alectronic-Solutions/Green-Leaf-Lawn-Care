export type City = {
  slug: string;
  name: string;
  county: string;
  zips: string[];
  neighborhoods: string[];
  /** One or two sentences that make the page specific to this city. */
  local: string[];
  lawnNote: string;
  nearby: string[];
  geo: { lat: number; lng: number };
  /** Home base gets "based in" copy instead of "serving". */
  home?: boolean;
};

export const cities: City[] = [
  {
    slug: "lodi",
    geo: { lat: 38.1302, lng: -121.2724 },
    name: "Lodi",
    county: "San Joaquin County",
    zips: ["95240", "95242"],
    neighborhoods: ["Downtown", "Lodi Lake", "the west side", "the east side"],
    local: [
      "Lodi is home base. Our shop is on Oak Ridge Avenue, so most Lodi routes are the first stop of the day.",
      "The sandy loam that makes this good vineyard ground also drains fast. Lawns here dry out quickly in July, so mowing height and sprinkler timing matter more than another bag of fertilizer.",
    ],
    lawnNote: "Sandy loam that drains fast, and long dry summers.",
    nearby: ["woodbridge", "acampo", "morada", "lockeford"],
    home: true,
  },
  {
    slug: "woodbridge",
    geo: { lat: 38.1541, lng: -121.3013 },
    name: "Woodbridge",
    county: "San Joaquin County",
    zips: ["95258"],
    neighborhoods: ["Old Woodbridge", "the river side"],
    local: [
      "Woodbridge has big shade trees, older homes, and lots that run down toward the Mokelumne River. Our crews trim the slopes by hand and flag every sprinkler head before aerating.",
      "Heavy shade means a lot of Woodbridge lawns do better with a fine fescue blend seeded in under the trees.",
    ],
    lawnNote: "Mature shade trees and river slopes.",
    nearby: ["lodi", "acampo"],
  },
  {
    slug: "acampo",
    geo: { lat: 38.1749, lng: -121.2786 },
    name: "Acampo",
    county: "San Joaquin County",
    zips: ["95220"],
    neighborhoods: ["Acampo", "the vineyard roads"],
    local: [
      "Acampo is mostly acreage, with a house and a lawn set back among the vines. We price the lawn you want kept, not the whole parcel.",
      "Many places here are on a well. We set the timer around the pump, and water deep and less often so the grass roots down.",
    ],
    lawnNote: "Country lots, well water, long driveways.",
    nearby: ["lodi", "woodbridge", "galt"],
  },
  {
    slug: "lockeford",
    geo: { lat: 38.1635, lng: -121.1499 },
    name: "Lockeford",
    county: "San Joaquin County",
    zips: ["95237"],
    neighborhoods: ["Old town", "the river bluff"],
    local: [
      "Lockeford mixes tight in-town lots with bigger places just outside. We run compact mowers in town so we can fit through narrow side yards and gates.",
      "Big old oaks drop late here. We plan the final leaf pass for December, not November.",
    ],
    lawnNote: "Small in-town lots, narrow gates, late-dropping oaks.",
    nearby: ["clements", "lodi", "linden"],
  },
  {
    slug: "clements",
    geo: { lat: 38.1908, lng: -121.088 },
    name: "Clements",
    county: "San Joaquin County",
    zips: ["95227"],
    neighborhoods: ["Clements", "the ranch roads"],
    local: [
      "Clements is where the valley floor starts to roll. Yards here get wind, deer and a lot of dry grass next door.",
      "We keep a wide, short mowed strip along the fence line through summer, when dry grass is a fire risk.",
    ],
    lawnNote: "Rolling ground, wind, and dry grass at the fence.",
    nearby: ["lockeford", "linden"],
  },
  {
    slug: "galt",
    geo: { lat: 38.2546, lng: -121.3 },
    name: "Galt",
    county: "Sacramento County",
    zips: ["95632"],
    neighborhoods: ["Old Town", "the newer subdivisions"],
    local: [
      "Galt has added a lot of new homes, and builders often lay sod over compacted fill. Those first few years decide whether the lawn roots in or peels up.",
      "New-build lawns in Galt get an aeration and seed plan for the first two falls, plus a watering schedule that trains roots to go deep.",
    ],
    lawnNote: "Newer homes, sod over compacted fill.",
    nearby: ["acampo", "woodbridge"],
  },
  {
    slug: "stockton",
    geo: { lat: 37.9577, lng: -121.2908 },
    name: "Stockton",
    county: "San Joaquin County",
    zips: ["95204", "95207", "95209", "95210", "95219"],
    neighborhoods: ["Lincoln Village", "Brookside", "Spanos Park", "the Miracle Mile"],
    local: [
      "We cover north and central Stockton. The soil here is heavy clay that cracks in August and holds water in January, which is why aeration makes such a visible difference.",
      "On clay we water in two short rounds instead of one long one, so it soaks in and does not run down the gutter.",
    ],
    lawnNote: "Heavy clay that cracks in summer and puddles in winter.",
    nearby: ["morada", "lodi", "linden"],
  },
  {
    slug: "morada",
    geo: { lat: 38.0385, lng: -121.2497 },
    name: "Morada",
    county: "San Joaquin County",
    zips: ["95212"],
    neighborhoods: ["Morada", "the country lanes"],
    local: [
      "Morada lots are large, tree-lined and often flood irrigated or on a well. Many lawns here have been mowed short for decades.",
      "Raising the cut height and a steady fall seeding program usually thickens these lawns within one season.",
    ],
    lawnNote: "Large older lots, mature trees, thin turf.",
    nearby: ["stockton", "lodi"],
  },
  {
    slug: "linden",
    geo: { lat: 38.0213, lng: -121.0838 },
    name: "Linden",
    county: "San Joaquin County",
    zips: ["95236"],
    neighborhoods: ["Downtown Linden", "the orchard roads"],
    local: [
      "Linden is cherry and walnut country, and the yards sit right up against the orchards. We plan around harvest traffic and spray days next door.",
      "Walnut leaves and hulls are hard on grass. We get them off the lawn early instead of waiting for the last drop.",
    ],
    lawnNote: "Orchard edges, walnut leaves, loam soil.",
    nearby: ["clements", "lockeford", "stockton"],
  },
];

export function getCity(slug: string) {
  return cities.find((c) => c.slug === slug);
}
