"use client";
import { useState } from "react";
import { Plus, Search, Trash2 } from "lucide-react";
import { useStore, update, removeUser } from "@/kit/data/store";
import { companies } from "@/kit/data/sample";
import { USER_ROLES, userRoleLabel } from "@/kit/data/cms";
import type { User } from "@/kit/data/types";
import { useRole } from "@/kit/role/RoleContext";
import { Button } from "@/kit/ui/Button";
import { ConfirmDialog, Dialog } from "@/kit/ui/Dialog";
import { SelectField, TextField } from "@/kit/ui/Field";
import { StatusPill } from "@/kit/ui/Pill";
import { useToast } from "@/kit/ui/Toast";
import { AdminOnly } from "../_components/AdminOnly";
import { PageHeader } from "../_components/PageHeader";
import { Card, SampleTag } from "../_components/ui";

const toStore = (label: string): User["role"] => (label === "University Admin" ? "Admin" : label === "Strategic Alliance Team" ? "SAT" : (label as User["role"]));
const sel = "h-10 rounded-[6px] border border-line bg-surface px-3 text-[14px]";

function UsersScreen() {
  const users = useStore((s) => s.users);
  const { userName } = useRole();
  const toast = useToast();
  const [q, setQ] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [inviting, setInviting] = useState(false);
  const [removing, setRemoving] = useState<User | null>(null);
  const [f, setF] = useState({ name: "", email: "", phone: "", role: USER_ROLES[1] as string, org: "" });
  const [tried, setTried] = useState(false);
  const needsOrg = f.role === "Organisation Supervisor";
  const emailBad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email);
  const rows = users.filter((u) => `${u.name} ${u.email}`.toLowerCase().includes(q.toLowerCase()) && (!role || userRoleLabel(u.role) === role) && (!status || u.status === status));
  const invite = () => {
    setTried(true);
    if (!f.name.trim() || emailBad || (needsOrg && !f.org)) return;
    update((s) => ({ ...s, users: [{ id: `u-${Date.now()}`, name: f.name.trim(), email: f.email.trim(), role: toStore(f.role), status: "Invited", lastActive: "" }, ...s.users] }));
    toast.success(`Invitation sent to ${f.email.trim()} (sample, no email sent).`);
    setF({ name: "", email: "", phone: "", role: USER_ROLES[1], org: "" }); setTried(false); setInviting(false);
  };
  return (
    <>
      <PageHeader title="Users" badge={<SampleTag />} subtitle="People who can sign in to the CMS and what they can do." primary={<Button icon={Plus} onClick={() => setInviting(true)}>Invite</Button>} />
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="relative w-full max-w-[300px]"><label htmlFor="u-q" className="sr-only">Search people</label><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
          <input id="u-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search people" className="w-full h-10 rounded-[6px] border border-line bg-surface pl-9 pr-3 text-[14px]" /></div>
        <label htmlFor="u-role" className="sr-only">Role</label><select id="u-role" className={sel} value={role} onChange={(e) => setRole(e.target.value)}><option value="">All roles</option>{USER_ROLES.map((r) => <option key={r}>{r}</option>)}</select>
        <label htmlFor="u-status" className="sr-only">Status</label><select id="u-status" className={sel} value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option>{["Active", "Invited", "Suspended"].map((r) => <option key={r}>{r}</option>)}</select>
      </div>
      <Card title={`People (${rows.length})`}>
        <div className="overflow-x-auto -mx-5"><table className="w-full text-[13px] min-w-[760px]">
          <thead><tr className="text-left text-muted bg-surface-2">{["Name", "Email", "Role", "Status", "Action"].map((h) => <th key={h} className="px-5 py-2.5 font-semibold">{h}</th>)}</tr></thead>
          <tbody>{rows.map((u) => (
            <tr key={u.id} className="border-t border-line"><td className="px-5 py-3 font-semibold">{u.name}{u.name === userName && <span className="ml-2 text-[12px] text-muted">(you)</span>}</td><td className="px-5">{u.email}</td><td className="px-5">{userRoleLabel(u.role)}</td><td className="px-5"><StatusPill status={u.status} /></td>
              <td className="px-5">{u.name !== userName && <button type="button" onClick={() => setRemoving(u)} title="Remove user" aria-label={`Remove ${u.name}`} className="inline-flex w-8 h-8 items-center justify-center rounded-[6px] border border-line hover:bg-danger-tint text-danger"><Trash2 size={15} aria-hidden /></button>}</td></tr>
          ))}</tbody>
        </table></div>
      </Card>
      <Dialog open={inviting} onClose={() => setInviting(false)} title="Invite someone" footer={<><Button variant="secondary" onClick={() => setInviting(false)}>Cancel</Button><Button onClick={invite}>Send invitation</Button></>}>
        <p className="text-[13px] text-muted mb-4">They&apos;ll get an email with a link to set up their account. Email is required, since every workflow here (signature requests, decisions, approvals) is tied to it.</p>
        <div className="space-y-4">
          <TextField id="in-name" label="Name" required maxLength={120} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} error={tried && !f.name.trim() ? "Enter their name." : undefined} />
          <TextField id="in-email" label="Email" type="email" required maxLength={160} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} error={tried && emailBad ? "Enter a valid email address." : undefined} />
          <TextField id="in-phone" label="Phone" inputMode="tel" maxLength={30} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
          <SelectField id="in-role" label="Role" options={[...USER_ROLES]} value={f.role} onChange={(e) => setF({ ...f, role: e.target.value })} />
          {needsOrg && <SelectField id="in-org" label="Organisation" required hint="Which company this contact belongs to." options={[{ value: "", label: "Choose" }, ...companies.map((c) => ({ value: c.id, label: c.name }))]} value={f.org} onChange={(e) => setF({ ...f, org: e.target.value })} error={tried && !f.org ? "Choose their organisation." : undefined} />}
        </div>
      </Dialog>
      <ConfirmDialog open={!!removing} onClose={() => setRemoving(null)} danger title={`Remove ${removing?.name}?`} body="They will lose access to the CMS straight away." confirmLabel="Remove"
        onConfirm={() => { if (removing) { removeUser(removing.id); toast.success(`${removing.name} removed (sample).`); } setRemoving(null); }} />
    </>
  );
}

export default function UsersPage() {
  return <AdminOnly><UsersScreen /></AdminOnly>;
}
