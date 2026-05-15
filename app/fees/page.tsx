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

export default async function FeesPage({ searchParams }: PageProps) {
  const { tab } = await searchParams;
  const activeSubtab = getActiveChild("/fees", tab);
  const activeTitle = activeSubtab?.label ?? "Fee Structure";

  return (
    <AppLayout>
      <div className="space-y-8">
        <SectionHeader
          title={activeSubtab ? `Fees / ${activeTitle}` : "Fees"}
          description="Tuition and payment placeholders for the school finance setup."
          action="Add Fee"
        />
        <SubtabPanel
          parent="Fees"
          active={activeTitle}
          description="Use this setup area to define tuition, collection statuses, and fee report placeholders."
        />
        <div className="grid grid-cols-3 gap-5">
          <StatCard label="Projected Revenue" value="P 684k" detail="Based on sample enrollment" />
          <StatCard label="Open Balances" value="P 92k" detail="Placeholder receivables" />
          <StatCard label="Payment Plans" value="3" detail="Draft billing templates" />
        </div>
        <ResourceManager config={resourceConfigs.fees} activeSubtab={activeTitle} />
      </div>
    </AppLayout>
  );
}
