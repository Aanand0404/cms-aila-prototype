"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, ButtonLink } from "@/kit/ui/Button";
import { SelectField, TextField } from "@/kit/ui/Field";
import { useToast } from "@/kit/ui/Toast";
import { NewContractFrame, Section } from "./NewContractFrame";
import { A } from "../../_components/nav";

export type FieldDef = { key: string; label: string; required?: boolean; options?: { value: string; label: string }[]; type?: string };

/** Project Description and Student Agreement forms. Fields follow the real list columns; the full field set is to be confirmed. */
export function SimpleContractForm({ title, subtitle, crumb, tab, fields }: { title: string; subtitle: string; crumb: string; tab: string; fields: FieldDef[] }) {
  const [v, setV] = useState<Record<string, string>>({});
  const [tried, setTried] = useState(false);
  const toast = useToast();
  const router = useRouter();
  const missing = fields.filter((f) => f.required && !v[f.key]?.trim());
  const submit = () => {
    setTried(true);
    if (missing.length) return;
    toast.success(`${crumb} created as a draft (sample, not saved).`);
    router.push(`${A}/contracts?tab=${tab}`);
  };
  return (
    <NewContractFrame title={title} subtitle={subtitle} crumb={crumb}
      footer={<><ButtonLink variant="secondary" href={`${A}/contracts/new`}>Cancel</ButtonLink><Button onClick={submit}>Create draft</Button></>}>
      <Section title="Details">
        {fields.map((f) => {
          const error = tried && f.required && !v[f.key]?.trim() ? `Enter ${f.label.toLowerCase()}.` : undefined;
          const on = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setV((s) => ({ ...s, [f.key]: e.target.value }));
          return f.options
            ? <SelectField key={f.key} id={`f-${f.key}`} label={f.label} required={f.required} options={[{ value: "", label: "Choose" }, ...f.options]} value={v[f.key] ?? ""} onChange={on} error={error} />
            : <TextField key={f.key} id={`f-${f.key}`} label={f.label} required={f.required} type={f.type ?? "text"} maxLength={160} value={v[f.key] ?? ""} onChange={on} error={error} />;
        })}
      </Section>
    </NewContractFrame>
  );
}
