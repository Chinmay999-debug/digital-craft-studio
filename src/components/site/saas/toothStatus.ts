export type ToothStatus = "healthy" | "filling" | "caries" | "crown" | "missing";

export const STATUS_LABEL: Record<ToothStatus, string> = {
  healthy: "Healthy",
  filling: "Filling",
  caries: "Caries",
  crown: "Crown",
  missing: "Missing",
};
