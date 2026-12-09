"use client";
import { useState } from "react";
import { Dialog } from "@/kit/ui/Dialog";
import { Button } from "@/kit/ui/Button";
import { TextArea } from "@/kit/ui/Field";
import { useToast } from "@/kit/ui/Toast";

/** Same as the real CMS: a dialog opened from the sidebar, not a page. */
export function ReportIssueDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [text, setText] = useState("");
  const toast = useToast();
  const send = () => { toast.success("Thanks. Your report was sent (sample, nothing is stored)."); setText(""); onClose(); };
  return (
    <Dialog open={open} onClose={onClose} title="Report an issue"
      footer={<><Button variant="secondary" onClick={onClose}>Cancel</Button><Button onClick={send} disabled={text.trim().length < 5}>Continue</Button></>}>
      <TextArea id="issue" label="What went wrong?" value={text} onChange={(e) => setText(e.target.value)} maxLength={2000} rows={5}
        placeholder="What were you trying to do, and what happened instead?" />
    </Dialog>
  );
}
