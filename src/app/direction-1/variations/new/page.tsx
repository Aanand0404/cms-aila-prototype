"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { addApproval, addVariation, useStore } from "@/kit/data/store";
import { TODAY, byId, companyName, ukDate } from "@/kit/data/sample";
import { useRole } from "@/kit/role/RoleContext";
import { SelectField, TextArea, TextField } from "@/kit/ui/Field";
import { useToast } from "@/kit/ui/Toast";
import { PageHeader } from "../../_d1/PageHeader";
import { Redline } from "../../_d1/Facts";
import { ChoiceCards, ReviewList, Wizard } from "../../_d1/Wizard";
import { to } from "../../_d1/href";

type What = "end" | "start" | "other";
const WHAT: { value: What; label: string; hint: string }[] = [
  { value: "end", label: "End date", hint: "Extend or shorten the placement." },
  { value: "start", label: "Start date", hint: "Move the start of the placement." },
  { value: "other", label: "Something else", hint: "Hours, supervisor, location or another term." },
];
const STEPS = ["Contract", "Change", "Reason", "Review"];

/** Variation wizard: pick the contract, say what changes (shown as a redline), give a reason, submit. */
export default function NewVariationPage() {
  const router = useRouter();
  const params = useSearchParams();
  const { success: toast } = useToast();
  const { userName } = useRole();
  const contracts = useStore((s) => s.contracts).filter((c) => c.status === "Active" || c.status === "Signed");
  const [step, setStep] = useState(0);
  const [tried, setTried] = useState(false);
  const [f, setF] = useState({ contractId: params.get("contract") ?? "", what: "" as What | "", to: "", other: "", reason: "" });
  const c = byId(contracts, f.contractId);
  const from = f.what === "end" ? c?.end : f.what === "start" ? c?.start : undefined;
  const summary = f.what === "other" ? f.other.trim() : `${f.what === "end" ? "End date" : "Start date"} to ${f.to ? ukDate(f.to) : ""}`;

  const errors: Record<string, string>[] = [
    { contractId: c ? "" : "Choose the contract to vary" },
    {
      what: f.what ? "" : "Choose what changes",
      to: f.what && f.what !== "other" && !f.to ? "Enter the new date" : f.what && f.what !== "other" && f.to === from ? "The new date is the same as the current one" : "",
      other: f.what === "other" && f.other.trim().length < 5 ? "Describe the change in a few words" : "",
    },
    { reason: f.reason.trim().length < 10 ? "Give a reason of at least 10 characters" : "" },
    {},
  ];
  const err = (k: string) => (tried ? errors[step][k] ?? "" : "");

  const next = () => {
    setTried(true);
    if (Object.values(errors[step]).some(Boolean)) return;
    setTried(false);
    if (step < STEPS.length - 1) return setStep(step + 1);
    const id = `v${Date.now().toString(36)}`;
    const ref = `VR-${String(40 + Math.floor(Math.random() * 60)).padStart(3, "0")}`;
    addVariation({ id, ref, contractId: f.contractId, change: summary, status: "Requested", requested: TODAY, by: userName });
    addApproval({ id: `a${id}`, title: `Variation ${ref}: ${summary}`, kind: "Variation", refId: id, submittedBy: userName, submitted: TODAY, status: "Awaiting review", due: TODAY });
    toast(`${ref} sent for approval`);
    router.push(to("variations"));
  };
  const back = () => (step === 0 ? router.push(to("variations")) : (setTried(false), setStep(step - 1)));
  const titles = ["Which contract is changing?", "What changes?", "Why is it changing?", "Check and submit"];

  return (
    <div>
      <PageHeader title="New variation" back={{ href: to("variations"), label: "Variations" }} />
      <Wizard steps={STEPS} current={step} title={titles[step]} onBack={back} onNext={next} nextLabel={step === 3 ? "Submit for approval" : undefined}>
        {step === 0 && (
          <SelectField id="nv-contract" label="Contract" required value={f.contractId} error={err("contractId")} hint="Only active and signed contracts can be varied."
            options={[{ value: "", label: "Choose a contract" }, ...contracts.map((k) => ({ value: k.id, label: `${k.ref} · ${k.title} · ${companyName(k.companyId)}` }))]}
            onChange={(e) => setF({ ...f, contractId: e.target.value })} />
        )}
        {step === 1 && (
          <>
            <ChoiceCards name="what" legend="What changes" options={WHAT} value={f.what} onChange={(v) => setF({ ...f, what: v, to: "" })} error={err("what")} />
            {f.what && f.what !== "other" && (
              <>
                <p className="text-copy text-muted">Currently {from ? ukDate(from) : "not set"}</p>
                <TextField id="nv-to" label={`New ${f.what === "end" ? "end" : "start"} date`} type="date" required value={f.to} error={err("to")} onChange={(e) => setF({ ...f, to: e.target.value })} />
              </>
            )}
            {f.what === "other" && <TextField id="nv-other" label="The change" required value={f.other} error={err("other")} hint="For example: Hours from 35 to 28 a week" onChange={(e) => setF({ ...f, other: e.target.value })} />}
          </>
        )}
        {step === 2 && <TextArea id="nv-reason" label="Reason" required rows={4} value={f.reason} error={err("reason")} onChange={(e) => setF({ ...f, reason: e.target.value })} />}
        {step === 3 && c && (
          <ReviewList rows={[
            { label: "Contract", value: `${c.ref} · ${c.title}` },
            { label: "Company", value: companyName(c.companyId) },
            { label: "Change", value: f.what === "other" ? f.other : <Redline from={from ? ukDate(from) : undefined} to={ukDate(f.to)} /> },
            { label: "Reason", value: f.reason },
          ]} />
        )}
      </Wizard>
    </div>
  );
}
