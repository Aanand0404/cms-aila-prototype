"use client";
import { useState } from "react";
import { UserPlus } from "lucide-react";
import { useStore, addUser, setUser } from "@/kit/data/store";
import { TODAY, ukDate } from "@/kit/data/sample";
import { AdminOnly } from "@/kit/role/AdminOnly";
import { Button } from "@/kit/ui/Button";
import { DataTable } from "@/kit/ui/DataTable";
import { MoreMenu } from "@/kit/ui/MoreMenu";
import { Status } from "@/kit/ui/Status";
import { useToast } from "@/kit/ui/Toast";
import type { User } from "@/kit/data/types";
import { EditDialog } from "../records/EditDialog";
import { PageHead } from "../shell/PageHead";

function Users() {
  const users = useStore((s) => s.users);
  const toast = useToast();
  const [inviting, setInviting] = useState(false);

  return (
    <div className="mx-auto max-w-[1040px]">
      <PageHead title="Users" sub={`${users.length} people can sign in. Only Admins see this page.`} action={<Button icon={UserPlus} onClick={() => setInviting(true)}>Invite user</Button>} />
      <DataTable<User>
        rows={users}
        label="Users"
        columns={[
          { key: "name", header: "Name", render: (u) => <><span className="block font-semibold text-heading">{u.name}</span><span className="text-meta text-muted">{u.email}<span className="md:hidden">, {u.role}</span></span></> },
          { key: "role", header: "Role", render: (u) => u.role, hideOnPhone: true },
          { key: "status", header: "Status", render: (u) => <Status status={u.status} /> },
          { key: "last", header: "Last active", render: (u) => ukDate(u.lastActive), hideOnPhone: true },
        ]}
        actions={(u) => (
          <MoreMenu
            compact
            label={`More actions for ${u.name}`}
            items={[
              { label: "Suspend", danger: true, hidden: u.status === "Suspended", onSelect: () => { setUser(u.id, { status: "Suspended" }); toast.success(`${u.name} suspended`); } },
              { label: "Reactivate", hidden: u.status !== "Suspended", onSelect: () => { setUser(u.id, { status: "Active" }); toast.success(`${u.name} reactivated`); } },
            ]}
          />
        )}
      />
      <EditDialog
        open={inviting}
        onClose={() => setInviting(false)}
        title="Invite user"
        values={{ name: "", email: "", role: "SAT" }}
        fields={[
          { key: "name", label: "Full name" },
          { key: "email", label: "Email", type: "email" },
          { key: "role", label: "Role", options: ["Admin", "SAT"] },
        ]}
        onSave={(v) => {
          addUser({ id: `u${Date.now()}`, name: v.name, email: v.email, role: v.role as User["role"], status: "Invited", lastActive: TODAY });
          setInviting(false);
          toast.success(`Invitation sent to ${v.email}`);
        }}
      />
    </div>
  );
}

/** Users is Admin only: SATs get the shared no-access message, and the palette never offers it to them. */
export function UsersScreen() {
  return (
    <AdminOnly>
      <Users />
    </AdminOnly>
  );
}
