"use client";

import { useState, type FormEvent } from "react";

export function ReportForm({ reviewId }: { reviewId: number }) {
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reviewId, reason }),
      });
      const body = await res.json();
      if (res.ok) setDone(true);
      else setMessage(body.error);
    } catch {
      setMessage("Could not send the report. Please try again.");
    }
  }

  if (done) return <p role="status" className="mt-6 font-semibold">Thanks, your report was saved.</p>;

  return (
    <form onSubmit={submit} className="mt-6">
      <fieldset className="space-y-2">
        <legend className="mb-2 font-semibold">Why are you reporting it?</legend>
        {["Spam", "Offensive", "Not about this place", "Something else"].map((r) => (
          <label key={r} className="flex items-center gap-3 rounded-lg border border-line bg-white p-3">
            <input type="radio" name="reason" checked={reason === r} onChange={() => setReason(r)} className="accent-brand" />
            {r}
          </label>
        ))}
      </fieldset>
      {message && <p role="alert" className="mt-3 font-semibold text-bad">{message}</p>}
      <button disabled={!reason} className="mt-5 w-full rounded-lg bg-brand py-3 font-bold text-white disabled:opacity-40">Send report</button>
    </form>
  );
}
