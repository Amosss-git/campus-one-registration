import { getActiveChild } from "@/components/dashboard/data";
import { ResourceManager } from "@/components/dashboard/ResourceManager";
import { resourceConfigs } from "@/components/dashboard/resourceConfig";
import { AppLayout } from "@/components/layout/AppLayout";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SubtabPanel } from "@/components/ui/SubtabPanel";

type PageProps = {
  searchParams: Promise<{ tab?: string | string[] }>;
};

export default async function ClassesPage({ searchParams }: PageProps) {
  const { tab } = await searchParams;
  const activeSubtab = getActiveChild("/classes", tab);
  const activeTitle = activeSubtab?.label ?? "Class List";

  return (
    <AppLayout>
      <div className="space-y-8">
        <SectionHeader
          title={activeSubtab ? `Classes / ${activeTitle}` : "Classes"}
          description="Draft class sections prepared for the school registration workspace."
          action="Add Class"
        />
        <SubtabPanel
          parent="Classes"
          active={activeTitle}
          description="Use this setup area to add classes, update section statuses, and prepare room/adviser assignments."
        />
        <ResourceManager config={resourceConfigs.classes} activeSubtab={activeTitle} />
      </div>
    </AppLayout>
  );
}
