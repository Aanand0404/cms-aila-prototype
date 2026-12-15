"use client";
import { useState } from "react";
import { SidePanel } from "@/kit/ui/SidePanel";
import { TextField } from "@/kit/ui/Field";
import { Button } from "@/kit/ui/Button";
import { useToast } from "@/kit/ui/Toast";
import { saveEdit } from "../../_lib/local";
import type { Editable } from "../../_lib/records";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f: Editable, v: string): string | undefined {
  const t = v.trim();
  if (!t) return `Enter the ${f.label.toLowerCase()}.`;
  if (t.length > 120) return "Keep it under 120 characters.";
  if (f.kind === "email" && !EMAIL.test(t)) return "Enter an email address like name@example.ac.uk.";
  return undefined;
}

/** Update a record's editable field in the shared side panel, with validation (front end only). */
export function EditPanel({ id, fields, title, open, onClose }: { id: string; fields: Editable[]; title: string; open: boolean; onClose: () => void }) {
  const toast = useToast();
  const [values, setValues] = useState<Record<string, string>>(() => Object.fromEntries(fields.map((f) => [f.key, f.value])));
  const [submitted, setSubmitted] = useState(false);
  const errors = Object.fromEntries(fields.map((f) => [f.key, validate(f, values[f.key] ?? "")]));
  const valid = Object.values(errors).every((e) => !e);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (!valid) return;
    fields.forEach((f) => saveEdit(id, f.key, values[f.key].trim()));
    toast.success("Saved. Sample data only, nothing left this browser.");
    onClose();
  };

  return (
    <SidePanel
      open={open}
      onClose={onClose}
      title="Edit record"
      description={title}
      footer={<div className="flex gap-3"><Button type="submit" form="edit-record">Save</Button><Button variant="secondary" onClick={onClose}>Cancel</Button></div>}
    >
      <form id="edit-record" noValidate onSubmit={save} className="space-y-5">
        {fields.map((f) => (
          <TextField
            key={f.key}
            id={`edit-${f.key}`}
            label={f.label}
            type={f.kind === "email" ? "email" : "text"}
            required
            maxLength={120}
            value={values[f.key] ?? ""}
            error={submitted ? errors[f.key] : undefined}
            onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
          />
        ))}
      </form>
    </SidePanel>
  );
}
