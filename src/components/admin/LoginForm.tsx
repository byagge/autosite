"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Lock } from "lucide-react";
import { BrandName } from "@/components/providers/SiteBrandProvider";

export function LoginForm() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/admin/login", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (!res.ok) {
      setError("Invalid password");
      setLoading(false);
      return;
    }

    // Full navigation so the new session cookie is always sent (avoids RSC cache loop).
    window.location.assign("/admin");
  };

  return (
    <form
      onSubmit={submit}
      className="w-full max-w-md rounded-[24px] bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:rounded-[28px] sm:p-8"
    >
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
        <Lock className="h-7 w-7" />
      </div>
      <h1 className="mb-2 text-2xl font-extrabold text-gray-900">Admin Panel</h1>
      <p className="mb-8 text-sm text-gray-500">
        <BrandName className="font-semibold text-gray-700" /> content management
      </p>

      <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-gray-400">
        Password
      </label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="mb-4 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
        autoFocus
      />

      {error && <p className="mb-4 text-sm font-semibold text-red-500">{error}</p>}

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
