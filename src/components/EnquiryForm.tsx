"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { RefreshCw } from "lucide-react";
import { enquiriesService } from "@/src/services/enquiries.service";

const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function generateCode(len = 6): string {
  let code = "";
  for (let i = 0; i < len; i++) {
    code += CHARS[Math.floor(Math.random() * CHARS.length)];
  }
  return code;
}

const input =
  "mt-1 w-full rounded-xl border border-border bg-transparent px-3 py-2 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30";

export default function EnquiryForm({ service }: { service: string }) {
  const [captcha, setCaptcha] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const drawCaptcha = useCallback((code: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#18181b";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle noise lines
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = `rgba(212, 175, 55, ${0.2 + Math.random() * 0.3})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.stroke();
    }

    // Characters with slight rotation
    ctx.font = "bold 20px monospace";
    ctx.textBaseline = "middle";
    for (let i = 0; i < code.length; i++) {
      ctx.save();
      const x = 14 + i * 20;
      const y = canvas.height / 2 + (Math.random() * 6 - 3);
      ctx.translate(x, y);
      ctx.rotate((Math.random() - 0.5) * 0.35);
      ctx.fillStyle = "#f5d061";
      ctx.fillText(code[i], 0, 0);
      ctx.restore();
    }
  }, []);

  const refreshCaptcha = useCallback(() => {
    const next = generateCode();
    setCaptcha(next);
    drawCaptcha(next);
  }, [drawCaptcha]);

  useEffect(() => {
    refreshCaptcha();
  }, [refreshCaptcha]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    const form = e.currentTarget;
    const { website, security, ...data } = Object.fromEntries(new FormData(form));

    if (website || !captcha) return;
    if (String(security || "").trim().toUpperCase() !== captcha) {
      setMessage("Incorrect CAPTCHA code. Please try again.");
      refreshCaptcha();
      return;
    }

    setSubmitting(true);
    setMessage("");
    try {
      await enquiriesService.createEnquiry({
        service,
        name: String(data.name || "").trim(),
        email: String(data.email || "").trim(),
        contact: String(data.contact || "").trim(),
        city: String(data.city || "").trim(),
        requirement: String(data.requirement || "").trim(),
      });
      form.reset();
      refreshCaptcha();
      setMessage("Thank you! Your enquiry has been submitted and a confirmation email has been sent.");
    } catch (err) {
      setMessage(
        err instanceof Error
          ? err.message
          : "Failed to submit enquiry. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {message && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed right-5 top-24 z-50 flex max-w-sm items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-semibold shadow-xl backdrop-blur-md ${
            message.startsWith("Thank you")
              ? "border-emerald-500/40 bg-emerald-950/90 text-emerald-100"
              : "border-red-500/40 bg-red-950/90 text-red-100"
          }`}
        >
          <span>{message}</span>
          <button
            type="button"
            onClick={() => setMessage("")}
            aria-label="Dismiss notification"
            className="ml-auto text-xs opacity-70 hover:opacity-100"
          >
            ✕
          </button>
        </div>
      )}
      <form
        id="enquiry"
        onSubmit={handleSubmit}
        className="scroll-mt-20 space-y-3 rounded-3xl border border-border border-t-[3px] border-t-gold bg-surface p-5 shadow-xl shadow-gold/10 sm:p-6"
      >
      <h2 className="text-xl font-bold">Discuss your requirement</h2>

      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        aria-label="Leave this field empty"
        className="hidden"
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-xs font-medium">
          Name *
          <input name="name" type="text" autoComplete="name" required className={input} />
        </label>
        <label className="block text-xs font-medium">
          Email *
          <input name="email" type="email" autoComplete="email" required className={input} />
        </label>
        <label className="block text-xs font-medium">
          Contact No. *
          <input name="contact" type="tel" autoComplete="tel" required className={input} />
        </label>
        <label className="block text-xs font-medium">
          City *
          <input name="city" type="text" autoComplete="address-level2" required className={input} />
        </label>
      </div>

      <label className="block text-xs font-medium">
        Requirement *
        <textarea name="requirement" rows={2} required className={input} />
      </label>

      <div className="space-y-1.5">
        <span className="block text-xs font-medium">Security CAPTCHA *</span>
        <div className="flex flex-wrap items-center gap-2.5">
          <canvas
            ref={canvasRef}
            width={140}
            height={38}
            className="rounded-lg border border-border"
            aria-label="CAPTCHA image"
          />
          <button
            type="button"
            onClick={refreshCaptcha}
            aria-label="Refresh CAPTCHA"
            className="rounded-lg border border-border p-2 text-muted transition hover:border-gold hover:text-foreground"
          >
            <RefreshCw size={16} />
          </button>
          <input
            name="security"
            required
            placeholder="Enter code"
            autoComplete="off"
            className="min-w-[120px] flex-1 rounded-xl border border-border bg-transparent px-3 py-2 text-sm uppercase outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
          />
        </div>
      </div>

      {message && (
        <p className="text-xs font-medium text-accent">{message}</p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-gold w-full rounded-full py-2.5 text-sm font-bold disabled:opacity-60"
      >
        {submitting ? "Submitting..." : "Submit Enquiry"}
      </button>
    </form>
    </>
  );
}
