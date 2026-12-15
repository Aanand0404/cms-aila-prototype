"use client";
import { useState } from "react";
import { Button } from "@/kit/ui/Button";
import { Dialog } from "@/kit/ui/Dialog";
import { SelectField, TextField } from "@/kit/ui/Field";

export type EditField = { key: string; label: string; options?: string[]; type?: "email" | "text" };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Edit a record's main details. Every field is required, trimmed and length-limited; emails are checked. */
export function EditDialog({ open, onClose, title, fields, values, onSave }: {
  open: boolean; onClose: () => void; title: string; fields: EditField[]; values: Record<string, string>; onSave: (v: Record<string, string>) => void;
}) {
  const [form, setForm] = useState(values);
  const [tried, setTried] = useState(false);

  const errorFor = (f: EditField) => {
    const v = (form[f.key] ?? "").trim();
    if (!v) return `Enter the ${f.label.toLowerCase()}`;
    if (v.length > 120) return "Keep it under 120 characters";
    if (f.type === "email" && !EMAIL.test(v)) return "Enter an email address like name@example.com";
    return undefined;
  };
  const close = () => { setForm(values); setTried(false); onClose(); };
  const save = () => {
    setTried(true);
    if (fields.some(errorFor)) return;
    onSave(Object.fromEntries(fields.map((f) => [f.key, form[f.key].trim()])));
    setTried(false);
  };

  return (
    <Dialog
      open={open}
      onClose={close}
      title={title}
      footer={
        <>
          <Button variant="secondary" onClick={close}>Cancel</Button>
          <Button onClick={save}>Save changes</Button>
        </>
      }
    >
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); save(); }} noValidate>
        {fields.map((f) =>
          f.options ? (
            <SelectField key={f.key} id={`d3-edit-${f.key}`} label={f.label} required options={f.options.map((o) => ({ value: o, label: o }))} value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
          ) : (
            <TextField key={f.key} id={`d3-edit-${f.key}`} label={f.label} required type={f.type ?? "text"} maxLength={120} value={form[f.key] ?? ""} error={tried ? errorFor(f) : undefined} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
          ),
        )}
      </form>
    </Dialog>
  );
}
