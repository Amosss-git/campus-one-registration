"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function Home() {
  const router = useRouter();
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Submitting registration...");

    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/school/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("schoolName"),
        representative: formData.get("representative"),
        email: formData.get("email"),
        contactNumber: formData.get("contactNumber"),
        targetSubdomain: formData.get("targetSubdomain"),
        schoolType: formData.get("schoolType"),
      }),
    });
    const result = await response.json();

    if (!response.ok) {
      setMessage(result.message ?? "Registration failed.");
      return;
    }

    setMessage(result.message);
    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen bg-slate-100">
      <section className="grid min-h-screen grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col justify-between bg-slate-950 px-16 py-12 text-white">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-md bg-amber-400 text-base font-bold text-slate-950">
              C1
            </div>
            <div>
              <p className="text-lg font-semibold">Campus One</p>
              <p className="text-sm text-slate-400">School Registration System</p>
            </div>
          </div>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-amber-300">
              Main system onboarding
            </p>
            <h1 className="mt-5 text-6xl font-semibold leading-[1.02] tracking-normal">
              Register and prepare your school workspace.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
              A clean frontend prototype for school representatives to submit school
              details, review setup progress, and manage starter admin modules before
              future subdomain provisioning.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <Link
                href="/dashboard"
                className="rounded-md bg-amber-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
              >
                Open Dashboard
              </Link>
              <a
                href="#registration"
                className="rounded-md border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                View Form
              </a>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm text-slate-300">
            <div className="rounded-lg border border-white/10 p-4">
              <p className="text-2xl font-semibold text-white">10</p>
              <p className="mt-1">Admin tabs</p>
            </div>
            <div className="rounded-lg border border-white/10 p-4">
              <p className="text-2xl font-semibold text-white">4</p>
              <p className="mt-1">Future portals</p>
            </div>
            <div className="rounded-lg border border-white/10 p-4">
              <p className="text-2xl font-semibold text-white">0</p>
              <p className="mt-1">Backend services</p>
            </div>
          </div>
        </div>
        <div id="registration" className="flex items-center justify-center px-12 py-12">
          <div className="w-full max-w-xl rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-amber-600">
                Representative signup
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-slate-950">School registration</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Placeholder-only form for the temporary frontend build.
              </p>
            </div>
            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              {[
                ["School Name", "Campus One Demo Academy", "schoolName"],
                ["Representative Name", "Patric Rivera", "representative"],
                ["Official Email", "admin@demo.edu.ph", "email"],
                ["Contact Number", "+63 900 000 0000", "contactNumber"],
                ["Target Subdomain", "demo-campus", "targetSubdomain"],
              ].map(([label, placeholder, name]) => (
                <label key={label} className="block">
                  <span className="text-sm font-medium text-slate-700">{label}</span>
                  <input
                    className="mt-2 h-11 w-full rounded-md border border-slate-200 px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
                    name={name}
                    placeholder={placeholder}
                    required
                    type="text"
                  />
                </label>
              ))}
              <label className="block">
                <span className="text-sm font-medium text-slate-700">School Type</span>
                <select
                  className="mt-2 h-11 w-full rounded-md border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
                  name="schoolType"
                >
                  <option>Private school</option>
                  <option>Public school</option>
                  <option>College or university</option>
                </select>
              </label>
              <button
                className="block w-full rounded-md bg-slate-950 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-slate-800"
                type="submit"
              >
                Continue to Admin Dashboard
              </button>
              {message ? <p className="text-sm font-medium text-slate-600">{message}</p> : null}
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
