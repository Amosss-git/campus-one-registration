"use client";

import { FormEvent, useEffect, useState } from "react";
import type { SchoolProfile } from "@/lib/backend/types";

const initialSchool: SchoolProfile = {
  id: "school-demo",
  name: "",
  representative: "",
  email: "",
  contactNumber: "",
  schoolType: "",
  targetSubdomain: "",
  status: "draft",
  setupProgress: 0,
};

const fields = [
  { key: "name", label: "School Name", placeholder: "Campus One Demo Academy" },
  { key: "representative", label: "Representative", placeholder: "Patric Rivera" },
  { key: "email", label: "Official Email", placeholder: "admin@demo.edu.ph" },
  { key: "contactNumber", label: "Contact Number", placeholder: "+63 900 000 0000" },
  { key: "schoolType", label: "School Type", placeholder: "Private school" },
  { key: "targetSubdomain", label: "Target Subdomain", placeholder: "demo-campus" },
] as const;

export function RegistrationWorkspace() {
  const [school, setSchool] = useState<SchoolProfile>(initialSchool);
  const [message, setMessage] = useState("Loading registration details...");

  async function loadSchool() {
    const response = await fetch("/api/school");
    const data = (await response.json()) as SchoolProfile;
    setSchool(data);
    setMessage("Registration details loaded");
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadSchool();
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Saving registration details...");

    const response = await fetch("/api/school", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(school),
    });

    if (!response.ok) {
      setMessage("Unable to save registration details");
      return;
    }

    const data = (await response.json()) as SchoolProfile;
    setSchool(data);
    setMessage("Registration details saved");
  }

  async function submitForReview() {
    setMessage("Submitting school registration...");
    const response = await fetch("/api/school/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(school),
    });
    const data = await response.json();

    if (!response.ok) {
      setMessage(data.message ?? "Unable to submit registration");
      return;
    }

    setSchool(data.school);
    setMessage(data.message);
  }

  return (
    <section className="grid grid-cols-[1.15fr_0.85fr] gap-5">
      <form className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm" onSubmit={handleSubmit}>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-amber-600">
            School registration record
          </p>
          <h2 className="mt-2 text-xl font-semibold text-slate-950">Representative and school details</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            These details are visible inside the dashboard and are the basis for the future school subdomain.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          {fields.map((field) => (
            <label key={field.key} className="block">
              <span className="text-sm font-medium text-slate-700">{field.label}</span>
              <input
                className="mt-2 h-10 w-full rounded-md border border-slate-200 px-3 text-sm outline-none transition focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
                onChange={(event) => setSchool((current) => ({ ...current, [field.key]: event.target.value }))}
                placeholder={field.placeholder}
                type="text"
                value={school[field.key]}
              />
            </label>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-3">
          <button className="rounded-md bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950" type="submit">
            Save Registration
          </button>
          <button
            className="rounded-md bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white"
            onClick={submitForReview}
            type="button"
          >
            Submit for Review
          </button>
        </div>
        <p className="mt-3 text-sm font-medium text-slate-500">{message}</p>
      </form>

      <aside className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Registration status</p>
        <div className="mt-4 rounded-lg bg-slate-950 p-5 text-white">
          <p className="text-3xl font-semibold">{school.setupProgress}%</p>
          <p className="mt-2 text-sm text-slate-300">Setup progress</p>
          <div className="mt-4 h-2 rounded-full bg-white/10">
            <div className="h-2 rounded-full bg-amber-400" style={{ width: `${school.setupProgress}%` }} />
          </div>
        </div>

        <div className="mt-5 space-y-3 text-sm">
          {[
            ["School", school.name || "Not set"],
            ["Subdomain", school.targetSubdomain ? `${school.targetSubdomain}.campusone.test` : "Not set"],
            ["Status", school.status],
            ["Representative", school.representative || "Not set"],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-slate-500">{label}</span>
              <span className="font-semibold text-slate-950">{value}</span>
            </div>
          ))}
        </div>
      </aside>
    </section>
  );
}
