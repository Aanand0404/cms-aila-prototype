import { redline } from "../_lib/diff";

const del = "rounded-[4px] bg-danger-tint px-1 text-danger line-through decoration-2";
const ins = "rounded-[4px] bg-success-tint px-1 text-success underline decoration-2 underline-offset-4";

/**
 * Only the change: removed words struck through, added words underlined. Never colour alone:
 * strike and underline carry the meaning visually, and hidden words carry it for screen readers.
 */
export function Redline({ from, to, className = "" }: { from: string; to: string; className?: string }) {
  const segs = redline(from, to);
  return (
    <p className={`leading-relaxed ${className}`}>
      {segs.map((s, i) => (
        <span key={i}>
          {i > 0 && " "}
          {s.kind === "same" && <span className="text-body">{s.text}</span>}
          {s.kind === "del" && <del className={del}><span className="sr-only">Removed: </span>{s.text}</del>}
          {s.kind === "ins" && <ins className={ins}><span className="sr-only">Added: </span>{s.text}</ins>}
        </span>
      ))}
    </p>
  );
}
