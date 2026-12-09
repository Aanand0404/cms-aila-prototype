"use client";
import { useState } from "react";
import { Dialog } from "@/kit/ui/Dialog";
import { Button } from "@/kit/ui/Button";
import { SelectField, TextField } from "@/kit/ui/Field";
import { useToast } from "@/kit/ui/Toast";
import { MEMBERSHIPS } from "@/kit/data/cms";
import type { Company } from "@/kit/data/types";

const FIELDS: [string, string, string?][] = [
  ["legalName", "Legal name"], ["country", "Country of registration"], ["number", "Company number", "Digits only"], ["office", "Registered office"],
  ["signatory", "Authorised signatory"], ["designation", "Designation"], ["email", "Signatory email"], ["code", "Country code"], ["phone", "Signatory contact number"],
];

/** Same fields and rule as the real CMS: a trading name or legal name is required. */
export function AddCompanyDialog({ open, onClose, onAdd }: { open: boolean; onClose: () => void; onAdd: (c: Company) => void }) {
  const [v, setV] = useState<Record<string, string>>({ tier: "Bronze", code: "+44" });
  const [tried, setTried] = useState(false);
  const toast = useToast();
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setV((s) => ({ ...s, [k]: e.target.value }));
  const nameMissing = !v.name?.trim() && !v.legalName?.trim();
  const numberBad = !!v.number && !/^\d+$/.test(v.number);
  const emailBad = !!v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email);
  const submit = () => {
    setTried(true);
    if (nameMissing || numberBad || emailBad) return;
    const name = (v.name || v.legalName).trim();
    onAdd({ id: `new-${Date.now()}`, name, legalName: v.legalName?.trim() || name, tier: v.tier as Company["tier"], sector: "", contact: v.signatory ?? "", compliance: "Missing" } as Company);
    toast.success(`${name} added (sample, not saved).`);
    setV({ tier: "Bronze", code: "+44" }); setTried(false); onClose();
  };
  return (
    <Dialog open={open} onClose={onClose} title="Add company" wide
      footer={<><Button variant="secondary" onClick={onClose}>Cancel</Button><Button onClick={submit}>Add company</Button></>}>
      <p className="text-[13px] text-muted mb-4">A trading name or legal name is required. Everything else can be added later.</p>
      <div className="grid sm:grid-cols-2 gap-4">
        <TextField id="co-name" label="Trading name" hint="Fixed once the company is created." value={v.name ?? ""} onChange={set("name")} maxLength={120} error={tried && nameMissing ? "Enter a trading name or a legal name." : undefined} />
        <SelectField id="co-tier" label="Friends of UCL CS membership" options={MEMBERSHIPS} value={v.tier} onChange={set("tier")} />
        {FIELDS.map(([k, label, hint]) => (
          <TextField key={k} id={`co-${k}`} label={label} hint={hint} value={v[k] ?? ""} onChange={set(k)} maxLength={160} inputMode={k === "number" || k === "phone" ? "numeric" : undefined}
            type={k === "email" ? "email" : "text"} error={tried && ((k === "number" && numberBad) ? "Use digits only." : (k === "email" && emailBad) ? "Enter a valid email address." : undefined) || undefined} />
        ))}
      </div>
    </Dialog>
  );
}
