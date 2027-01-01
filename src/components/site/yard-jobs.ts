export type YardJob = "mow" | "feed" | "aerate" | "leaves" | "spring" | "storm";

export const JOB_BY_SERVICE: Record<string, YardJob> = {
  "lawn-mowing": "mow",
  fertilization: "feed",
  "aeration-overseeding": "aerate",
  "leaf-removal": "leaves",
  "spring-cleanup": "spring",
  "storm-cleanup": "storm",
};
