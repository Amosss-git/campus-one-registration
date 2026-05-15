import { getActiveChild } from "@/components/dashboard/data";
import { ResourceManager } from "@/components/dashboard/ResourceManager";
import { resourceConfigs } from "@/components/dashboard/resourceConfig";
import { AppLayout } from "@/components/layout/AppLayout";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SubtabPanel } from "@/components/ui/SubtabPanel";

type PageProps = {
  searchParams: Promise<{ tab?: string | string[] }>;
};

export default async function SubjectsPage({ searchParams }: PageProps) {
  const { tab } = await searchParams;
  const activeSubtab = getActiveChild("/subjects", tab);
  const activeTitle = activeSubtab?.label ?? "Subject List";

  return (
    <AppLayout>
      <div className="space-y-8">
        <SectionHeader
          title={activeSubtab ? `Subjects / ${activeTitle}` : "Subjects"}
          description="Subject catalog placeholders for class setup and professor view alignment."
          action="Add Subject"
        />
        <SubtabPanel
          parent="Subjects"
          active={activeTitle}
          description="Use this setup area to add subject offerings, curriculum rows, and teacher assignments."
        />
        <ResourceManager config={resourceConfigs.subjects} activeSubtab={activeTitle} />
      </div>
    </AppLayout>
  );
}
