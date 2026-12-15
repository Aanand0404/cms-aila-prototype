"use client";
import { useState } from "react";
import { UserPlus, Users } from "lucide-react";
import { addUser, removeUser, setUser, useStore } from "@/kit/data/store";
import { userRoleLabel } from "@/kit/data/cms";
import { ukDate } from "@/kit/data/sample";
import type { User } from "@/kit/data/types";
import { AdminOnly } from "@/kit/role/AdminOnly";
import { Button } from "@/kit/ui/Button";
import { ListRow, RowList } from "@/kit/ui/ListRow";
import { SidePanel } from "@/kit/ui/SidePanel";
import { ConfirmDialog } from "@/kit/ui/Dialog";
import { SelectField, TextField } from "@/kit/ui/Field";
import { useToast } from "@/kit/ui/Toast";
import { PageHeader } from "../_d1/PageHeader";
import { Loadable } from "../_d1/Loadable";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ROLES: User["role"][] = ["Admin", "SAT", "Organisation Supervisor", "Student"];
const roleOptions = ROLES.map((r) => ({ value: r, label: userRoleLabel(r) }));

function InvitePanel({ onClose }: { onClose: () => void }) {
  const { success: toast } = useToast();
  const users = useStore((s) => s.users);
  const [f, setF] = useState({ name: "", email: "", role: "SAT" as User["role"] });
  const [tried, setTried] = useState(false);
  const errors = {
    name: f.name.trim().length < 2 ? "Enter the person's full name" : "",
    email: !EMAIL.test(f.email) ? "Enter an email address like name@aidaview.com" : users.some((u) => u.email.toLowerCase() === f.email.toLowerCase()) ? "This person already has an account" : "",
  };
  const send = () => {
    setTried(true);
    if (errors.name || errors.email) return;
    addUser({ id: `u${Date.now()}`, name: f.name.trim(), email: f.email.trim(), role: f.role, status: "Invited", lastActive: "" });
    toast(`Invitation sent to ${f.email.trim()}`);
    onClose();
  };
  return (
    <SidePanel open onClose={onClose} title="Invite user" description="They get an email to set a password"
      footer={<><Button onClick={send}>Send invitation</Button><Button variant="secondary" onClick={onClose}>Cancel</Button></>}>
      <div className="space-y-4">
        <TextField id="iv-name" label="Full name" required value={f.name} error={tried ? errors.name : ""} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <TextField id="iv-email" label="Email" type="email" required value={f.email} error={tried ? errors.email : ""} onChange={(e) => setF({ ...f, email: e.target.value })} />
        <SelectField id="iv-role" label="Role" value={f.role} options={roleOptions} onChange={(e) => setF({ ...f, role: e.target.value as User["role"] })} />
      </div>
    </SidePanel>
  );
}

function UserPanel({ u, onClose }: { u: User; onClose: () => void }) {
  const { success: toast } = useToast();
  const [role, setRole] = useState(u.role);
  const [confirm, setConfirm] = useState<"suspend" | "remove" | null>(null);
  return (
    <SidePanel open onClose={onClose} title={u.name} description={u.email}
      footer={<><Button onClick={() => { setUser(u.id, { role }); toast(`${u.name} is now ${userRoleLabel(role)}`); onClose(); }}>Save changes</Button><Button variant="secondary" onClick={onClose}>Cancel</Button></>}>
      <div className="space-y-6">
        <SelectField id="up-role" label="Role" value={role} options={roleOptions} onChange={(e) => setRole(e.target.value as User["role"])} />
        <div className="border-t border-line pt-5">
          <p className="mb-3 text-[13px] font-semibold text-heading">Access</p>
          <div className="flex flex-wrap gap-2">
            {u.status !== "Suspended" && <Button variant="danger" onClick={() => setConfirm("suspend")}>Suspend access</Button>}
            <Button variant="danger" onClick={() => setConfirm("remove")}>Remove user</Button>
          </div>
        </div>
      </div>
      <ConfirmDialog open={confirm !== null} onClose={() => setConfirm(null)} danger
        title={confirm === "remove" ? `Remove ${u.name}?` : `Suspend ${u.name}?`}
        body={confirm === "remove" ? "They lose access straight away. Their records stay." : "They cannot sign in until you restore access."}
        confirmLabel={confirm === "remove" ? "Remove user" : "Suspend access"}
        onConfirm={() => {
          if (confirm === "remove") { removeUser(u.id); toast(`${u.name} removed`); } else { setUser(u.id, { status: "Suspended" }); toast(`${u.name} suspended`); }
          setConfirm(null); onClose();
        }} />
    </SidePanel>
  );
}

/** Users (Admin only; SATs get no link and see an access message). Primary action: invite a user. */
export default function UsersPage() {
  const users = useStore((s) => s.users);
  const [inviting, setInviting] = useState(false);
  const [open, setOpen] = useState<User | null>(null);
  return (
    <AdminOnly>
      <div className="mx-auto max-w-[920px]">
        <PageHeader title="Users" description={`${users.length} people can sign in`} action={<Button icon={UserPlus} onClick={() => setInviting(true)}>Invite user</Button>} />
        <Loadable empty="No users yet." emptyIcon={Users}>
          <RowList label="Users">
            {users.map((u) => (
              <ListRow key={u.id} title={u.name} meta={`${u.email} · ${userRoleLabel(u.role)}`} status={u.status} aside={u.lastActive ? `Active ${ukDate(u.lastActive)}` : undefined} onSelect={() => setOpen(u)} />
            ))}
          </RowList>
        </Loadable>
        {inviting && <InvitePanel onClose={() => setInviting(false)} />}
        {open && <UserPanel u={open} onClose={() => setOpen(null)} />}
      </div>
    </AdminOnly>
  );
}
