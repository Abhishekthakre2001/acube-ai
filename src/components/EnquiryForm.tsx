"use client";

import { FormEvent, useEffect, useState } from "react";

const newSum = () => [1 + Math.floor(Math.random() * 9), 1 + Math.floor(Math.random() * 9)];

const fields = [
  { name: "name", label: "Name", type: "text", auto: "name" },
  { name: "email", label: "Email", type: "email", auto: "email" },
  { name: "contact", label: "Contact No.", type: "tel", auto: "tel" },
  { name: "city", label: "City", type: "text", auto: "address-level2" },
];

const input = "mt-1 w-full rounded-xl border border-border bg-transparent px-4 py-3 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30";

export default function EnquiryForm({ service }: { service: string }) {
  const [sum, setSum] = useState<number[] | null>(null);
  const [message, setMessage] = useState("");

  // created after mount so server and browser HTML match
  useEffect(() => setSum(newSum()), []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const { website, security, ...data } = Object.fromEntries(new FormData(form));

    if (website || !sum) return; // honeypot filled: likely a bot
    if (Number(security) !== sum[0] + sum[1]) {
      setMessage("The security answer is incorrect. Please try the new sum.");
      setSum(newSum());
      return;
    }

    console.log("Service enquiry:", { service, ...data, consent: true });
    form.reset();
    setSum(newSum());
    setMessage("Test submission logged to the console. Nothing has been sent yet.");
  }

  return (
    <form id="enquiry" onSubmit={handleSubmit} className="scroll-mt-24 space-y-4 rounded-3xl border border-border border-t-[3px] border-t-gold bg-surface p-7 shadow-xl shadow-gold/10 sm:p-9">
      <h2 className="text-2xl font-bold">Discuss your requirement</h2>

      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" aria-label="Leave this field empty" className="hidden" />

      {fields.map((f) => (
        <label key={f.name} className="block font-medium">
          {f.label} *
          <input name={f.name} type={f.type} autoComplete={f.auto} required className={input} />
          {f.name === "email" && (
            <span className="text-sm font-normal text-muted">
              For security, one enquiry per email address is accepted every seven days.
            </span>
          )}
        </label>
      ))}

      <label className="block font-medium">
        Requirement *
        <textarea name="requirement" rows={4} required className={input} />
      </label>

      <label className="block font-medium">
        Security check * {sum ? `${sum[0]} + ${sum[1]} =` : ""}
        <input name="security" inputMode="numeric" required className={input} />
      </label>

      <label className="flex gap-3 text-sm">
        <input type="checkbox" required className="mt-1" />
        <span>
          I consent to Acube AI / Web Beta Pvt Ltd processing my information as described in the{" "}
          <a href="https://acubeai.com/privacy-policy" target="_blank" rel="noreferrer" className="underline">Privacy Policy</a>. *
        </span>
      </label>

      <button type="submit" className="btn-gold w-full rounded-full px-6 py-3 font-bold">
        Send enquiry
      </button>
      <p role="status">{message}</p>
    </form>
  );
}