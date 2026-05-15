import { getActiveChild } from "@/components/dashboard/data";
import { ResourceManager } from "@/components/dashboard/ResourceManager";
import { resourceConfigs } from "@/components/dashboard/resourceConfig";
import { AppLayout } from "@/components/layout/AppLayout";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SubtabPanel } from "@/components/ui/SubtabPanel";

type PageProps = {
  searchParams: Promise<{ tab?: string | string[] }>;
};

export default async function StudentsPage({ searchParams }: PageProps) {
  const { tab } = await searchParams;
  const activeSubtab = getActiveChild("/students", tab);
  const activeTitle = activeSubtab?.label ?? "Student Records";

  return (
    <AppLayout>
      <div className="space-y-8">
        <SectionHeader
          title={activeSubtab ? `Students / ${activeTitle}` : "Students"}
          description="Student record placeholders for representative review before production data is connected."
          action="Import Students"
        />
        <SubtabPanel
          parent="Students"
          active={activeTitle}
          description="Use this setup area to prepare student records, enrollment statuses, and ID template data."
        />
        <ResourceManager config={resourceConfigs.students} activeSubtab={activeTitle} />
      </div>
    </AppLayout>
  );
}
