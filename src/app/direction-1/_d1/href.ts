/** Direction 1 base path and link helper. Records use /direction-1/<section>/?id=<id> (static export). */
export const BASE = "/direction-1";

/** Shared data stores paths such as "approvals?id=a3" or "bulk-upload"; turn them into Direction 1 URLs. */
export function to(path = ""): string {
  if (!path) return `${BASE}/`;
  const [raw, query] = path.split("?");
  const seg = raw.replace(/^\/+|\/+$/g, "");
  const section = seg === "bulk-upload" ? "upload" : seg;
  return `${BASE}/${section}/${query ? `?${query}` : ""}`;
}

export const recordHref = (section: "students" | "companies" | "contracts" | "approvals", id: string) => to(`${section}?id=${id}`);
