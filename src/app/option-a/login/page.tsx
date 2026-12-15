"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogIn, Loader2 } from "lucide-react";
import { Button } from "@/kit/ui/Button";
import { TextField } from "@/kit/ui/Field";
import { useRole, type Role } from "@/kit/role/RoleContext";
import { useToast } from "@/kit/ui/Toast";

export default function LoginPage() {
  const router = useRouter();
  const { setRole } = useRole();
  const toast = useToast();
  const [email, setEmail] = useState("e.marsh@ucl.ac.uk");
  const [password, setPassword] = useState("");
  const [role, setR] = useState<Role>("Admin");
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
  const [busy, setBusy] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) next.email = "Enter a valid email address.";
    if (password.length < 8) next.password = "Enter at least 8 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setBusy(true);
    setTimeout(() => {
      if (password === "wrongpassword") { setBusy(false); setErrors({ form: "Email and password don't match." }); return; }
      setRole(role);
      toast.success(`Signed in as ${role === "SAT" ? "Strategic Advisor" : "Admin"}`);
      router.push("/option-a");
    }, 900);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-[1fr_520px]">
      <div className="hidden lg:flex flex-col justify-between on-dark bg-sidebar text-sidebar-text p-12">
        <div className="flex items-center gap-2"><span className="text-[26px] font-bold tracking-[0.12em]">AILA</span><span className="text-[12px] uppercase tracking-wider text-sidebar-muted">CMS</span></div>
        <div>
          <h2 className="font-display text-[40px] font-bold leading-tight max-w-[520px] !text-sidebar-text">Placements, contracts and compliance.</h2>
        </div>
        <p className="text-[13px] text-sidebar-muted">Prototype: Option A, sample data</p>
      </div>
      <div className="flex items-center justify-center p-6 bg-bg">
        <form onSubmit={submit} noValidate className="card w-full max-w-[420px] p-8 space-y-5">
          <div>
            <h1 className="text-[24px] font-bold text-heading">Sign in</h1>
          </div>
          {errors.form && <p role="alert" className="rounded-[6px] bg-surface-2 text-danger text-[13px] px-3 py-2">{errors.form}</p>}
          <TextField id="email" label="Email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
          <TextField id="password" label="Password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} />
          <fieldset>
            <legend className="text-[13px] font-semibold text-heading mb-1.5">Sign in as</legend>
            <div className="grid grid-cols-2 gap-2">
              {(["Admin", "SAT"] as Role[]).map((r) => (
                <label key={r} className={`flex items-center gap-2 h-[44px] px-3 rounded-[6px] border cursor-pointer text-[14px] ${role === r ? "border-primary bg-tint text-heading font-semibold" : "border-line text-heading"}`}>
                  <input type="radio" name="role" value={r} checked={role === r} onChange={() => setR(r)} className="accent-[var(--primary)]" />
                  {r === "SAT" ? "Strategic Advisor" : "Admin"}
                </label>
              ))}
            </div>
          </fieldset>
          <Button type="submit" icon={busy ? undefined : LogIn} className="w-full" disabled={busy}>
            {busy ? <><Loader2 size={18} className="animate-spin" aria-hidden />Signing in…</> : "Sign in"}
          </Button>
          <div className="flex justify-between text-[13px]">
            <Link href="#" className="text-primary hover:underline">Forgot password?</Link>
            <Link href="/" className="text-muted hover:underline">All options</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
