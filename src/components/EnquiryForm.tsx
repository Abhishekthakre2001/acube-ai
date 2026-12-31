
"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { enquiriesService } from "@/src/services/enquiries.service";

const input =
  "mt-1 w-full rounded-xl border border-border bg-transparent px-3 py-2 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30";

export default function EnquiryForm({ service }: { service: string }) {
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    const form = e.currentTarget;
    const formData = new FormData(form);

    const website = formData.get("website");
    const robotCheck = formData.get("robotCheck");
    const consent = formData.get("consent");

    if (website) return;

    if (robotCheck !== "verified") {
      setMessage("Please confirm that you are not a robot.");
      return;
    }

    if (consent !== "accepted") {
      setMessage("Please accept the Privacy Policy to continue.");
      return;
    }

    setSubmitting(true);
    setMessage("");

    try {
      await enquiriesService.createEnquiry({
        service,
        name: String(formData.get("name") || "").trim(),
        email: String(formData.get("email") || "").trim(),
        contact: String(formData.get("contact") || "").trim(),
        city: String(formData.get("city") || "").trim(),
        requirement: String(formData.get("requirement") || "").trim(),
      });

      form.reset();
      setMessage(
        "Thank you! Your enquiry has been submitted."
      );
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
          className={`fixed right-5 top-24 z-50 flex max-w-sm items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-semibold shadow-xl backdrop-blur-md ${message.startsWith("Thank you")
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
            <input name="name" type="text" autoComplete="name" required className={input} pattern="[A-Za-z ]+"
              title="Only alphabetic characters and spaces are allowed." />
          </label>

          <label className="block text-xs font-medium">
            Email *
            <input name="email" type="email" autoComplete="email" required className={input} />
          </label>

          <label className="block text-xs font-medium">
            Contact No. *
            <input name="contact" type="tel" autoComplete="tel" required
              pattern="[0-9]{10}"
              minLength={10}
              maxLength={10}
              inputMode="numeric"
              title="Please enter exactly 10 digits." className={input} />
          </label>

          <label className="block text-xs font-medium">
            City *
            <input name="city" type="text" autoComplete="address-level2" required
              pattern="[A-Za-z ]+"
              title="Only alphabetic characters and spaces are allowed." className={input} />
          </label>
        </div>

        <label className="block text-xs font-medium">
          Requirement *
          <textarea name="requirement" rows={2} required className={input} />
        </label>

        {/* I'm not a robot checkbox */}
        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-border p-3">
          <input
            type="checkbox"
            name="robotCheck"
            value="verified"
            required
            className="h-5 w-5 accent-gold"
          />
          <span className="text-sm font-medium">I'm not a robot</span>
        </label>

        {/* Privacy consent */}
        <label className="flex cursor-pointer items-start gap-2 text-xs leading-relaxed">
          <input
            type="checkbox"
            name="consent"
            value="accepted"
            required
            className="mt-0.5 h-4 w-4 shrink-0 accent-gold"
          />
          <span>
            I consent to Acube AI / Web Beta Pvt Ltd processing my information
            as described in the{" "}
            <Link
              href="/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold underline underline-offset-2"
            >
              Privacy Policy
            </Link>
            . *
          </span>
        </label>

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
