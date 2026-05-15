"use client";

import { useState } from "react";

type SectionHeaderProps = {
  title: string;
  description: string;
  action?: string;
};

export function SectionHeader({ title, description, action }: SectionHeaderProps) {
  const [status, setStatus] = useState<string>("");

  async function handleAction() {
    if (!action) {
      return;
    }

    setStatus("Saving...");

    const response = await fetch("/api/actions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ module: title, label: action }),
    });

    setStatus(response.ok ? "Action saved" : "Action failed");
  }

  return (
    <div className="flex items-start justify-between gap-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-amber-600">
          Campus One
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal text-slate-950">
          {title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{description}</p>
      </div>
      {action ? (
        <div className="flex shrink-0 flex-col items-end gap-2">
          <button
            className="h-11 rounded-md bg-amber-400 px-5 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-amber-300"
            onClick={handleAction}
            type="button"
          >
            {action}
          </button>
          {status ? <p className="text-xs font-medium text-slate-500">{status}</p> : null}
        </div>
      ) : null}
    </div>
  );
}
