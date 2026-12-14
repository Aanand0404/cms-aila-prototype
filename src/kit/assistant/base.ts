/** The direction a page belongs to, from its URL: "/direction-2/approvals" gives "/direction-2". */
export function baseOf(pathname: string): string {
  const m = pathname.match(/^\/direction-\d/);
  return m ? m[0] : "";
}

/** Base path of the page the user is on (client only; empty on the server). */
export const currentBase = () => (typeof window === "undefined" ? "" : baseOf(window.location.pathname));
