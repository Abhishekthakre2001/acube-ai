
"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Sora } from "next/font/google";

import { authService } from "@/src/services/auth.service";

const sora = Sora({
  subsets: ["latin"],
  weight: ["200", "500"],
});

const input =
  "w-full rounded-xl border border-border bg-transparent px-4 py-3 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30";

export default function LoginPage() {
  const router = useRouter();

  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    let active = true;

    async function checkExistingSession() {
      const token =
        typeof window !== "undefined"
          ? sessionStorage.getItem("auth_token")
          : null;

      if (!token) {
        if (active) setCheckingSession(false);
        return;
      }

      try {
        const user = await authService.me();
        if (!active) return;

        if (user && user.role?.toLowerCase() === "admin") {
          router.replace("/admin/dashboard");
          return;
        }

        sessionStorage.removeItem("auth_token");
      } catch {
        sessionStorage.removeItem("auth_token");
      }

      if (active) setCheckingSession(false);
    }

    checkExistingSession();

    return () => {
      active = false;
    };
  }, [router]);

  async function handleSubmit(
    e: FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setMessage("");

    const formData = new FormData(e.currentTarget);

    const email = String(
      formData.get("email") || ""
    ).trim().toLowerCase();

    const password = String(
      formData.get("password") || ""
    );

    try {
      const response = await authService.login({
        email,
        password,
      });

      // Support common backend response structures.
      const token =
        response.accessToken ||
        response.token ||
        response.data?.accessToken ||
        response.data?.token;

      if (!token) {
        setMessage("Authentication failed. No access token received.");
        return;
      }

      sessionStorage.setItem("auth_token", token);

      const user =
        response.user ||
        response.data?.user ||
        (await authService.me());

      if (!user || user.role?.toLowerCase() !== "admin") {
        sessionStorage.removeItem("auth_token");
        setMessage("Access denied. Admin privileges required.");
        return;
      }

      setMessage("Login successful. Redirecting...");

      router.replace("/admin/dashboard");
      router.refresh();

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  if (checkingSession) {
    return (
      <section className="flex min-h-[calc(100svh-85px)] items-center justify-center px-5 py-10">
        <p className="text-sm text-muted">Checking session...</p>
      </section>
    );
  }

  return (
    <section className="relative isolate flex min-h-[calc(100svh-85px)] items-center justify-center overflow-hidden px-5 py-10">

      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-[420px] w-[700px] max-w-full -translate-x-1/2 rounded-full bg-gold/20 blur-[140px]"
      />

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-5 rounded-3xl border border-border border-t-[3px] border-t-gold bg-surface p-7 shadow-xl shadow-gold/10 sm:p-9"
      >
        <h1
          className={`${sora.className} text-3xl font-extralight tracking-tight`}
        >
          Sign in
        </h1>

        <label className="block font-medium">
          Email

          <input
            name="email"
            type="email"
            autoComplete="username"
            required
            disabled={loading}
            className={`mt-1 ${input}`}
            placeholder="Enter your email"
          />
        </label>

        <div>
          <label
            htmlFor="password"
            className="font-medium"
          >
            Password
          </label>

          <div className="relative mt-1">
            <input
              id="password"
              name="password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              required
              disabled={loading}
              className={`${input} pr-20`}
              placeholder="Enter your password"
            />

            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              aria-pressed={show}
              aria-label={
                show ? "Hide password" : "Show password"
              }
              className="absolute inset-y-0 right-3 text-sm font-bold text-accent"
            >
              {show ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-gold w-full rounded-full px-6 py-3 font-bold disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>

        <p
          role="status"
          aria-live="polite"
          className="min-h-5 text-sm text-muted"
        >
          {message}
        </p>
      </form>
    </section>
  );
}
