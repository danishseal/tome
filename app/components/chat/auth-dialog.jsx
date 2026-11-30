"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { LogoMark } from "@/app/components/logo";

const MOCK_USER_KEY = "tome-mock-user";

export function AuthDialog() {
  const router = useRouter();
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const signup = mode === "signup";

  function submit(e) {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    // UI only: any credentials work. Store a mock user and continue.
    try {
      localStorage.setItem(
        MOCK_USER_KEY,
        JSON.stringify({ email, name: name || email.split("@")[0], plan: "Free plan" }),
      );
    } catch {}
    setTimeout(() => router.push("/chat/chat"), 500);
  }

  const input =
    "h-11 w-full rounded-lg border border-border-primary bg-surface-background px-3 text-[15px] text-text-primary outline-none transition placeholder:text-text-tertiary focus:border-text-tertiary";

  return (
    <main className="flex h-dvh w-full items-center justify-center bg-surface-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 32 }}
        role="dialog"
        aria-labelledby="auth-title"
        className="w-full max-w-[400px] rounded-2xl border border-border-primary bg-surface-primary p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_40px_rgba(0,0,0,0.06)]"
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <LogoMark className="size-10" />
          <h1 id="auth-title" className="text-[24px] leading-tight font-medium tracking-[-0.02em] text-text-primary">
            {signup ? "Create your account" : "Welcome back"}
          </h1>
          <p className="text-[14px] leading-relaxed text-text-tertiary">
            {signup ? "Start watching markets with Tome." : "Sign in to keep watching your markets."}
          </p>
        </div>

        <form onSubmit={submit} className="mt-6 flex flex-col gap-3">
          {signup && (
            <input className={input} placeholder="Name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
          )}
          <input className={input} type="email" required placeholder="Email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input
            className={input}
            type="password"
            required
            placeholder="Password"
            autoComplete={signup ? "new-password" : "current-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading}
            className="mt-1 h-11 w-full rounded-lg bg-text-primary text-[15px] font-medium text-surface-primary transition hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "One moment…" : signup ? "Sign up" : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-[14px] text-text-tertiary">
          {signup ? "Already have an account?" : "New to Tome?"}{" "}
          <button
            type="button"
            onClick={() => setMode(signup ? "signin" : "signup")}
            className="font-medium text-text-primary underline-offset-4 hover:underline"
          >
            {signup ? "Sign in" : "Create an account"}
          </button>
        </p>
      </motion.div>
    </main>
  );
}
