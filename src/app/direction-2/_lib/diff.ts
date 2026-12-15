/** A run of words that stayed, was removed or was added. */
export type Segment = { kind: "same" | "del" | "ins"; text: string };

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean);

/**
 * Word-level redline between two phrases (longest common subsequence, case-insensitive).
 * When the phrases share less than half their words, a word diff reads as noise, so the
 * whole phrase is shown as one removal and one addition instead.
 */
export function redline(from: string, to: string): Segment[] {
  const a = words(from);
  const b = words(to);
  const n = a.length;
  const m = b.length;
  const lcs: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      lcs[i][j] = a[i].toLowerCase() === b[j].toLowerCase() ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
    }
  }
  if (lcs[0][0] * 2 < Math.max(n, m)) return [{ kind: "del", text: from }, { kind: "ins", text: to }];

  const out: Segment[] = [];
  const push = (kind: Segment["kind"], text: string) => {
    const last = out[out.length - 1];
    if (last && last.kind === kind) last.text += ` ${text}`;
    else out.push({ kind, text });
  };
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i].toLowerCase() === b[j].toLowerCase()) { push("same", b[j]); i++; j++; }
    else if (lcs[i + 1][j] >= lcs[i][j + 1]) { push("del", a[i]); i++; }
    else { push("ins", b[j]); j++; }
  }
  while (i < n) push("del", a[i++]);
  while (j < m) push("ins", b[j++]);
  return out;
}
