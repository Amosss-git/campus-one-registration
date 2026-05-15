import { getActiveChild } from "@/components/dashboard/data";
import { ResourceManager } from "@/components/dashboard/ResourceManager";
import { resourceConfigs } from "@/components/dashboard/resourceConfig";
import { AppLayout } from "@/components/layout/AppLayout";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatCard } from "@/components/ui/StatCard";
import { SubtabPanel } from "@/components/ui/SubtabPanel";

type PageProps = {
  searchParams: Promise<{ tab?: string | string[] }>;
};

export default async function AttendancePage({ searchParams }: PageProps) {
  const { tab } = await searchParams;
  const activeSubtab = getActiveChild("/attendance", tab);
  const activeTitle = activeSubtab?.label ?? "Daily Monitor";

  return (
    <AppLayout>
      <div className="space-y-8">
        <SectionHeader
          title={activeSubtab ? `Attendance / ${activeTitle}` : "Attendance"}
          description="Attendance monitoring placeholders for class-level daily status."
          action="Create Report"
        />
        <SubtabPanel
          parent="Attendance"
          active={activeTitle}
          description="Use this setup area to add class attendance rows, update rates, and track monitoring statuses."
        />
        <div className="grid grid-cols-3 gap-5">
          <StatCard label="Present Today" value="141" detail="Sample daily attendance" />
          <StatCard label="Absent Today" value="8" detail="Across four sections" />
          <StatCard label="Average Rate" value="94.5%" detail="Placeholder calculation" />
        </div>
        <ResourceManager config={resourceConfigs.attendance} activeSubtab={activeTitle} />
      </div>
    </AppLayout>
  );
}
