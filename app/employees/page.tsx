import { getActiveChild } from "@/components/dashboard/data";
import { ResourceManager } from "@/components/dashboard/ResourceManager";
import { resourceConfigs } from "@/components/dashboard/resourceConfig";
import { AppLayout } from "@/components/layout/AppLayout";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SubtabPanel } from "@/components/ui/SubtabPanel";

type PageProps = {
  searchParams: Promise<{ tab?: string | string[] }>;
};

export default async function EmployeesPage({ searchParams }: PageProps) {
  const { tab } = await searchParams;
  const activeSubtab = getActiveChild("/employees", tab);
  const activeTitle = activeSubtab?.label ?? "Directory";

  return (
    <AppLayout>
      <div className="space-y-8">
        <SectionHeader
          title={activeSubtab ? `Employees / ${activeTitle}` : "Employees"}
          description="Faculty and staff setup placeholders for admin and professor access planning."
          action="Add Employee"
        />
        <SubtabPanel
          parent="Employees"
          active={activeTitle}
          description="Use this setup area to add employees, departments, role mapping, and invitation statuses."
        />
        <ResourceManager config={resourceConfigs.employees} activeSubtab={activeTitle} />
      </div>
    </AppLayout>
  );
}
