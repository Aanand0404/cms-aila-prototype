"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Leaf } from "lucide-react";
import { Button } from "@/kit/ui/Button";
import { TextField } from "@/kit/ui/Field";
import { to } from "../_d1/href";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Sign in: two fields and one primary action. Sample only: any valid email and 8+ character password works. */
export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tried, setTried] = useState(false);
  const errors = { email: EMAIL.test(email) ? "" : "Enter your work email address", password: password.length >= 8 ? "" : "Enter your password (at least 8 characters)" };
  return (
    <main id="main" className="flex min-h-screen items-center justify-center bg-bg px-4 py-12">
      <div className="w-full max-w-[400px]">
        <div className="mb-8 flex items-center justify-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-card bg-forest text-white"><Leaf size={18} aria-hidden /></span>
          <span className="font-display text-h2 text-heading">CMS</span>
        </div>
        <form noValidate className="card space-y-5 p-8" onSubmit={(e) => { e.preventDefault(); setTried(true); if (!errors.email && !errors.password) router.push(to()); }}>
          <div>
            <h1 className="font-display text-h2 text-heading">Sign in</h1>
            <p className="mt-1 text-copy text-muted">Placement contracts for Aid A View staff</p>
          </div>
          <TextField id="lg-email" label="Work email" type="email" autoComplete="username" required value={email} error={tried ? errors.email : ""} onChange={(e) => setEmail(e.target.value)} />
          <TextField id="lg-password" label="Password" type="password" autoComplete="current-password" required value={password} error={tried ? errors.password : ""} onChange={(e) => setPassword(e.target.value)} />
          <Button type="submit" className="w-full">Sign in</Button>
          <p className="text-center text-meta"><a href="#reset" className="text-primary hover:underline">Forgot your password?</a></p>
        </form>
        <p className="mt-6 text-center text-meta text-muted"><Link href="/" className="hover:underline">Sample prototype: back to all directions</Link></p>
      </div>
    </main>
  );
}
