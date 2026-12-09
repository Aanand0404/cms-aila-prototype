"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Plus, Eye, Search, Sparkles } from "lucide-react";
import { students as seed, companyName, byId, companies } from "@/kit/data/sample";
import { studentFacts, placementsFor, contractStatusLabel, type Placement } from "@/kit/data/cms";
import type { Student } from "@/kit/data/types";
import { Button } from "@/kit/ui/Button";
import { Dialog } from "@/kit/ui/Dialog";
import { TextField } from "@/kit/ui/Field";
import { Pill, StatusPill } from "@/kit/ui/Pill";
import { useToast } from "@/kit/ui/Toast";
import { PageHeader } from "../_components/PageHeader";
import { Card, Facts, Pager, SampleTag } from "../_components/ui";
import { A } from "../_components/nav";
import { useAssistant } from "../_assistant/AssistantProvider";

const tone: Record<Placement, "green" | "blue" | "lilac" | "grey" | "amber"> = { Signed: "green", Issued: "blue", Placed: "lilac", "No company yet": "amber", Draft: "grey" };

export default function Students() {
  const params = useSearchParams();
  const router = useRouter();
  const toast = useToast();
  const assistant = useAssistant();
  const [list, setList] = useState<Student[]>(seed);
  const [q, setQ] = useState(params.get("q") ?? "");
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", degree: "", sid: "" });
  const [tried, setTried] = useState(false);
  const openId = params.get("id");
  const open = openId ? byId(list, openId) : undefined;
  const rows = list.filter((s) => `${s.name} ${s.email}`.toLowerCase().includes(q.trim().toLowerCase()));
  const close = () => router.replace(`${A}/students`, { scroll: false });
  const add = () => {
    setTried(true);
    if (!form.name.trim()) return;
    setList((l) => [{ ...seed[0], id: `s-new-${Date.now()}`, name: form.name.trim(), email: form.email, degree: form.degree, companyId: "" }, ...l]);
    toast.success(`${form.name.trim()} added (sample, not saved).`);
    setForm({ name: "", email: "", phone: "", degree: "", sid: "" }); setTried(false); setAdding(false);
  };
  const f = open ? studentFacts(open) : null;
  return (
    <>
      <PageHeader title="Students" badge={<SampleTag />} subtitle="Every student, their degree and where they are placed." primary={<Button icon={Plus} onClick={() => setAdding(true)}>Add student</Button>} />
      <div className="relative w-full max-w-[360px] mb-4">
        <label htmlFor="s-q" className="sr-only">Search students</label>
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
        <input id="s-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search students" className="w-full h-10 rounded-[6px] border border-line bg-surface pl-9 pr-3 text-[14px]" />
      </div>
      <Card>
        <div className="overflow-x-auto -mx-5"><table className="w-full text-[13px] min-w-[820px]">
          <thead><tr className="text-left text-muted bg-surface-2">{["Student", "Email", "Degree", "Company", "Status", "Action"].map((h) => <th key={h} className="px-5 py-2.5 font-semibold">{h}</th>)}</tr></thead>
          <tbody>{rows.map((s) => { const p = studentFacts(s).placement; return (
            <tr key={s.id} className="border-t border-line hover:bg-surface-2">
              <td className="px-5 py-3"><Link href={`${A}/students?id=${s.id}`} scroll={false} className="font-semibold text-heading hover:underline">{s.name}</Link></td>
              <td className="px-5">{s.email}</td><td className="px-5">{s.degree}</td>
              <td className="px-5">{p === "No company yet" || !s.companyId ? "None" : <Link href={`${A}/companies?id=${s.companyId}`} className="hover:underline">{companyName(s.companyId)}</Link>}</td>
              <td className="px-5"><Pill tone={tone[p]}>{p}</Pill></td>
              <td className="px-5"><Link href={`${A}/students?id=${s.id}`} scroll={false} aria-label={`View ${s.name}`} title="View student" className="inline-flex w-8 h-8 items-center justify-center rounded-[6px] border border-line hover:bg-surface"><Eye size={16} aria-hidden /></Link></td>
            </tr>); })}</tbody>
        </table></div>
        {rows.length === 0 && <p className="py-6 text-center text-muted text-[14px]">No students match “{q}”.</p>}
        <Pager shown={rows.length} total={rows.length} />
      </Card>

      <Dialog open={!!openId && !assistant.open} onClose={close} title={open?.name ?? "Student not found"} wide footer={<>{open && <Button variant="secondary" icon={Sparkles} onClick={assistant.openPanel}>Ask AILA</Button>}<Button variant="secondary" onClick={close}>Close</Button></>}>
        {!open || !f ? <p className="text-[14px] text-muted">This student does not exist or was removed.</p> : (
          <>
            <Facts items={[["Email", open.email], ["Contact number", f.phone], ["Degree programme", open.degree], ["Student ID", f.studentId]]} />
            <h3 className="font-bold text-[15px] mt-6 mb-2">Placements</h3>
            <table className="w-full text-[13px]"><thead><tr className="text-left text-muted">{["Project", "Company", "Status"].map((h) => <th key={h} className="py-2 font-semibold">{h}</th>)}</tr></thead>
              <tbody>{placementsFor(open).map((k) => <tr key={k.id} className="border-t border-line"><td className="py-2.5"><Link href={`${A}/contracts?id=${k.id}`} className="font-semibold hover:underline">{k.title}</Link></td><td>{byId(companies, k.companyId)?.name}</td><td><StatusPill status={contractStatusLabel(k.status)} /></td></tr>)}</tbody></table>
          </>
        )}
      </Dialog>

      <Dialog open={adding} onClose={() => setAdding(false)} title="Add a student" footer={<><Button variant="secondary" onClick={() => setAdding(false)}>Cancel</Button><Button onClick={add}>Add student</Button></>}>
        <p className="text-[13px] text-muted mb-4">A name is required. Everything else can be filled in later.</p>
        <div className="space-y-4">
          <TextField id="st-name" label="Full name" required maxLength={120} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={tried && !form.name.trim() ? "Enter the student's full name." : undefined} />
          <TextField id="st-email" label="Email" type="email" maxLength={160} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <TextField id="st-phone" label="Contact number" inputMode="tel" maxLength={30} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <TextField id="st-degree" label="Degree programme" maxLength={120} value={form.degree} onChange={(e) => setForm({ ...form, degree: e.target.value })} />
          <TextField id="st-sid" label="Student ID" inputMode="numeric" maxLength={20} value={form.sid} onChange={(e) => setForm({ ...form, sid: e.target.value })} />
        </div>
      </Dialog>
    </>
  );
}
