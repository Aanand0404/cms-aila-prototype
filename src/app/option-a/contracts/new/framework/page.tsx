"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { companies } from "@/kit/data/sample";
import { AGREEMENTS, MEMBERSHIPS, companyFacts } from "@/kit/data/cms";
import { Button, ButtonLink } from "@/kit/ui/Button";
import { SelectField, TextArea, TextField } from "@/kit/ui/Field";
import { useToast } from "@/kit/ui/Toast";
import { NewContractFrame, Section } from "../NewContractFrame";
import { A } from "../../../_components/nav";

export default function FrameworkForm() {
  const companyId = useSearchParams().get("company");
  const pre = companies.find((c) => c.id === companyId);
  const f = pre ? companyFacts[pre.id] : undefined;
  const [v, setV] = useState<Record<string, string>>({ legal: pre?.legalName ?? "", country: f?.country ?? "England and Wales", number: f?.companyNumber ?? "", office: f?.registeredOffice ?? "", agreement: AGREEMENTS[0], tier: pre?.tier ?? "Bronze", signatory: f?.signatory ?? "", designation: f?.designation ?? "", email: f?.signatoryEmail ?? "", code: "+44", phone: f?.phone ?? "" });
  const [tried, setTried] = useState(false);
  const toast = useToast();
  const router = useRouter();
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setV((s) => ({ ...s, [k]: e.target.value }));
  const err = (k: string, msg: string, bad = !v[k]?.trim()) => (tried && bad ? msg : undefined);
  const emailBad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email ?? "");
  const submit = () => {
    setTried(true);
    if (!v.legal.trim() || !v.country.trim() || !v.signatory.trim() || emailBad) return;
    toast.success(`Framework agreement for ${v.legal} created as a draft (sample, not saved).`);
    router.push(`${A}/contracts?tab=frameworks`);
  };
  return (
    <NewContractFrame title="Framework Placement Agreement" subtitle="Between the university and an organisation." crumb="Framework Agreement"
      secondary={<ButtonLink variant="secondary" href={`${A}/bulk-upload?type=framework`}>Bulk upload</ButtonLink>}
      footer={<><ButtonLink variant="secondary" href={`${A}/contracts/new`}>Cancel</ButtonLink><Button onClick={submit}>Create draft</Button></>}>
      <Section title="Company">
        <TextField id="fw-legal" label="Incorporated / legal name" required maxLength={160} value={v.legal} onChange={set("legal")} error={err("legal", "Enter the organisation's legal name.")} />
        <TextField id="fw-country" label="Country of registration" required maxLength={80} value={v.country} onChange={set("country")} error={err("country", "Enter the country of registration.")} />
        <TextField id="fw-number" label="Company number" inputMode="numeric" maxLength={12} value={v.number} onChange={set("number")} error={tried && v.number && !/^\d+$/.test(v.number) ? "Use digits only." : undefined} />
        <div className="sm:col-span-2"><TextArea id="fw-office" label="Registered office" rows={2} maxLength={300} value={v.office} onChange={set("office")} /></div>
      </Section>
      <Section title="Membership">
        <SelectField id="fw-agreement" label="Agreement" options={AGREEMENTS} value={v.agreement} onChange={set("agreement")} />
        <SelectField id="fw-tier" label="Membership" options={MEMBERSHIPS} value={v.tier} onChange={set("tier")} />
      </Section>
      <Section title="Signing authority (organisation)">
        <TextField id="fw-sig" label="Authorised signatory" required maxLength={120} value={v.signatory} onChange={set("signatory")} error={err("signatory", "Enter who signs for the organisation.")} />
        <TextField id="fw-des" label="Designation" maxLength={120} value={v.designation} onChange={set("designation")} />
        <TextField id="fw-email" label="Signatory email" type="email" required maxLength={160} value={v.email} onChange={set("email")} error={tried && emailBad ? "Enter a valid email address." : undefined} />
        <div className="grid grid-cols-[96px_1fr] gap-3"><TextField id="fw-code" label="Code" maxLength={5} value={v.code} onChange={set("code")} /><TextField id="fw-phone" label="Contact number" inputMode="tel" maxLength={20} value={v.phone} onChange={set("phone")} /></div>
      </Section>
    </NewContractFrame>
  );
}
