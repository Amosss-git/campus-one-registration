import { RegistrationSummary } from "@/components/dashboard/RegistrationSummary";
import { AppLayout } from "@/components/layout/AppLayout";
import { DashboardCard } from "@/components/ui/DashboardCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatCard } from "@/components/ui/StatCard";
import { readDb } from "@/lib/backend/store";

export default async function DashboardPage() {
  const db = await readDb();

  return (
    <AppLayout>
      <div className="space-y-8">
        <SectionHeader
          title="Dashboard"
          description="Welcome back. Review school onboarding progress, setup metrics, and registration-admin placeholders."
          action="Save Draft"
        />
        <div className="grid grid-cols-4 gap-5">
          <StatCard label="Total Students" value={String(db.students.length)} detail="Registered setup records" />
          <StatCard label="Total Employees" value={String(db.employees.length)} detail="Faculty and admin users" />
          <StatCard label="Revenue" value="P 684k" detail="Projected collections" />
          <StatCard label="Setup Progress" value={`${db.school.setupProgress}%`} detail="Registration draft" />
        </div>
        <RegistrationSummary school={db.school} />
        <div className="grid grid-cols-[1.4fr_0.8fr] gap-6">
          <DashboardCard title="Welcome, School Representative">
            <div className="rounded-lg bg-slate-950 p-6 text-white">
              <p className="text-2xl font-semibold">Demo School onboarding is in progress.</p>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
                Complete the profile, verify sample class structures, invite admin users, and review the starter
                finance and attendance placeholders before the future production merge.
              </p>
            </div>
          </DashboardCard>
          <DashboardCard title="Recent Activity">
            <div className="space-y-3">
              {db.activities.map((activity) => (
                <div key={activity} className="rounded-md border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                  {activity}
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>
      </div>
    </AppLayout>
  );
}
