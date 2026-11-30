import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/gaming-preview")({
  beforeLoad: () => {
    if (!import.meta.env.DEV) throw notFound();
  },
  component: GamingPreview,
});
function GamingPreview() {
  const [plan, setPlan] = useState("Growth");
  const [enabled, setEnabled] = useState(false);
  return (
    <main className="mx-auto max-w-2xl space-y-5 p-6">
      <p className="text-sm text-slate-500">Synthetic restaurant · Owner preview</p>
      <h1 className="text-3xl font-bold">Gaming settings</h1>
      <section className="space-y-4 rounded-2xl border bg-white p-5 text-slate-900">
        <label className="flex items-center justify-between gap-4">
          Preview plan
          <select
            className="rounded-lg border p-2"
            value={plan}
            onChange={(event) => {
              setPlan(event.target.value);
              setEnabled(false);
            }}
          >
            {["Starter", "Growth", "Pro"].map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label className="flex items-center justify-between gap-4">
          Allow table games
          <input
            type="checkbox"
            checked={enabled}
            disabled={plan === "Starter"}
            onChange={(event) => setEnabled(event.target.checked)}
          />
        </label>
        <p role="status">
          {plan === "Starter"
            ? "Gaming requires Growth or Pro."
            : enabled
              ? "Gaming enabled in this preview."
              : "Gaming is off."}
        </p>
      </section>
      <p className="text-sm text-slate-500">Preview settings reset on refresh.</p>
    </main>
  );
}
