import type { SchoolProfile } from "@/lib/backend/types";

type RegistrationSummaryProps = {
  school: SchoolProfile;
};

export function RegistrationSummary({ school }: RegistrationSummaryProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-amber-600">
            Registration details
          </p>
          <h2 className="mt-2 text-xl font-semibold text-slate-950">{school.name}</h2>
          <p className="mt-2 text-sm text-slate-500">
            Representative: {school.representative} / {school.email}
          </p>
        </div>
        <span className="rounded-full bg-amber-50 px-4 py-2 text-xs font-semibold uppercase text-amber-700">
          {school.status}
        </span>
      </div>
      <div className="mt-5 grid grid-cols-4 gap-4 text-sm">
        <div className="rounded-md bg-slate-50 p-4">
          <p className="text-slate-500">Target subdomain</p>
          <p className="mt-1 font-semibold text-slate-950">{school.targetSubdomain}.campusone.test</p>
        </div>
        <div className="rounded-md bg-slate-50 p-4">
          <p className="text-slate-500">School type</p>
          <p className="mt-1 font-semibold text-slate-950">{school.schoolType}</p>
        </div>
        <div className="rounded-md bg-slate-50 p-4">
          <p className="text-slate-500">Contact</p>
          <p className="mt-1 font-semibold text-slate-950">{school.contactNumber}</p>
        </div>
        <div className="rounded-md bg-slate-50 p-4">
          <p className="text-slate-500">Setup progress</p>
          <p className="mt-1 font-semibold text-slate-950">{school.setupProgress}%</p>
        </div>
      </div>
    </section>
  );
}
