"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Inbox, Undo2 } from "lucide-react";
import { DirectionShell } from "@/kit/shell/DirectionShell";
import { PrototypeMenu } from "@/kit/shell/PrototypeMenu";
import { GlobalSearch } from "@/kit/shell/GlobalSearch";
import { AskAilaButton } from "@/kit/assistant/AskAilaButton";
import { Button } from "@/kit/ui/Button";
import { Status, type StatusTone } from "@/kit/ui/Status";
import { ListRow, RowList } from "@/kit/ui/ListRow";
import { SidePanel } from "@/kit/ui/SidePanel";
import { ConfirmDialog } from "@/kit/ui/Dialog";
import { EmptyState, ErrorState, SkeletonTable } from "@/kit/ui/States";
import { UploadBox } from "@/kit/ui/UploadBox";
import { useToast } from "@/kit/ui/Toast";
import { approvals, students } from "@/kit/data/sample";

const SWATCHES: [string, string][] = [["bg", "bg"], ["surface", "surface"], ["surface-2", "surface-2"], ["tint", "tint"], ["primary", "primary"], ["forest", "forest"], ["heading", "ink"], ["body", "text"], ["muted", "muted"], ["line", "border"], ["danger", "danger"], ["warning", "warning"], ["info", "info"]];
const TYPE = [["text-display font-display", "Display 40"], ["text-h1 font-display", "Heading 1, 30"], ["text-h2", "Heading 2, 22"], ["text-h3", "Heading 3, 18"], ["text-lead", "Lead 16"], ["text-copy", "Copy 14"], ["text-meta", "Meta 12"]];
const TONES: [string, StatusTone][] = [["Active", "positive"], ["Expiring", "attention"], ["Missing", "critical"], ["Issued", "info"], ["Draft", "neutral"]];
type Demo = "loading" | "empty" | "error";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-10">
      <h2 className="mb-6 text-h3 text-heading">{title}</h2>
      {children}
    </section>
  );
}

function Showcase() {
  const toast = useToast();
  const [panel, setPanel] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [demo, setDemo] = useState<Demo>("loading");
  const [selected, setSelected] = useState(students[0].id);
  const a = approvals[0];

  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex h-16 max-w-page items-center gap-6 px-6">
          <Link href="/" className="flex items-center gap-2 text-copy font-semibold text-heading"><ArrowLeft size={16} aria-hidden /> Directions</Link>
          <GlobalSearch base="/direction-1" />
          <div className="ml-auto flex items-center gap-3"><AskAilaButton /><PrototypeMenu /></div>
        </div>
      </header>
      <main id="main" className="mx-auto max-w-page space-y-2 px-6 py-14">
        <h1 className="font-display text-h1 text-heading">Shared foundation</h1>
        <p className="mt-2 mb-8 max-w-read text-lead text-body">Tokens and components used by all three directions. Documented in documents/design-system.md.</p>

        <Section title="Colour">
          <ul className="grid grid-cols-3 gap-4 sm:grid-cols-5 lg:grid-cols-7">
            {SWATCHES.map(([s, v]) => (
              <li key={s} className="text-meta text-muted"><span className="mb-2 block h-12 rounded-card border border-line" style={{ background: `var(--${v})` }} />{s}</li>
            ))}
          </ul>
        </Section>

        <Section title="Type scale">
          <ul className="space-y-3">{TYPE.map(([c, l]) => <li key={l} className={`${c} text-heading`}>{l}</li>)}</ul>
        </Section>

        <Section title="Buttons: one solid primary per screen, everything else quiet">
          <div className="flex flex-wrap items-center gap-3">
            <Button icon={Check} onClick={() => toast.success("Approved. Sample only, nothing was saved.")}>Approve</Button>
            <Button variant="secondary" icon={Undo2} onClick={() => setConfirm(true)}>Return</Button>
            <Button variant="ghost" onClick={() => setPanel(true)}>Open side panel</Button>
            <Button variant="ghost" onClick={() => toast.error("Could not save. Try again.")}>Show error toast</Button>
          </div>
        </Section>

        <Section title="Status: a word and a dot, never colour alone">
          <ul className="flex flex-wrap gap-6">{TONES.map(([w, t]) => <li key={w}><Status status={w} tone={t} /></li>)}</ul>
        </Section>

        <Section title="List rows: title, one meta line, one status, one fact">
          <div className="max-w-read">
            <RowList label="Sample students">
              {students.slice(0, 4).map((s) => (
                <ListRow key={s.id} title={s.name} meta={s.degree} status={s.compliance} selected={s.id === selected} onSelect={() => setSelected(s.id)} />
              ))}
            </RowList>
          </div>
        </Section>

        <Section title="Loading, empty and error states">
          <div role="group" aria-label="Choose a state to preview" className="mb-5 flex gap-2">
            {(["loading", "empty", "error"] as Demo[]).map((d) => (
              <Button key={d} variant={demo === d ? "secondary" : "ghost"} aria-pressed={demo === d} onClick={() => setDemo(d)}>{d[0].toUpperCase() + d.slice(1)}</Button>
            ))}
          </div>
          <div className="rounded-card border border-line bg-surface p-6">
            {demo === "loading" && <SkeletonTable rows={3} cols={3} />}
            {demo === "empty" && <EmptyState icon={Inbox} message="Nothing needs you today." actionLabel="Show the loading state" onAction={() => setDemo("loading")} />}
            {demo === "error" && <ErrorState onRetry={() => setDemo("loading")} />}
          </div>
        </Section>

        <Section title="Upload with progress">
          <div className="max-w-read"><UploadBox accept={["pdf", "docx", "csv"]} onComplete={(ok, bad) => toast.success(`${ok} uploaded${bad ? `, ${bad} failed` : ""}.`)} /></div>
        </Section>
      </main>

      <SidePanel open={panel} onClose={() => setPanel(false)} title={a.title} description={`${a.kind} \u00b7 submitted by ${a.submittedBy}`}
        footer={<><Button onClick={() => { setPanel(false); toast.success("Approved. Sample only."); }}>Approve</Button><Button variant="secondary" onClick={() => setPanel(false)}>Close</Button></>}>
        <p className="text-copy text-body">Details on demand open here, to the right, the same way as Ask AILA.</p>
      </SidePanel>
      <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} onConfirm={() => { setConfirm(false); toast.success("Returned with your reason. Sample only."); }}
        title="Return for changes?" body="The submitter is told what to change." confirmLabel="Return" reasonLabel="What needs to change" />
    </>
  );
}

export function FoundationShowcase() {
  return <DirectionShell><Showcase /></DirectionShell>;
}
