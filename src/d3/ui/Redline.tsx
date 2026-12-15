/** The change as a redline: the old value struck through, the new value emphasised. Screen readers hear "changed from X to Y". */
export function Redline({ from, to }: { from: string; to: string }) {
  return (
    <span>
      <span className="sr-only">changed from {from} to {to}</span>
      <span aria-hidden>
        <del className="text-muted decoration-danger/70">{from}</del>
        <span className="mx-1.5 text-muted">to</span>
        <ins className="font-semibold text-heading no-underline">{to}</ins>
      </span>
    </span>
  );
}
