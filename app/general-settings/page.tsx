import { AppLayout } from "@/components/layout/AppLayout";
import { getActiveChild } from "@/components/dashboard/data";
import { RegistrationWorkspace } from "@/components/dashboard/RegistrationWorkspace";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SubtabPanel } from "@/components/ui/SubtabPanel";

type PageProps = {
  searchParams: Promise<{ tab?: string | string[] }>;
};

export default async function GeneralSettingsPage({ searchParams }: PageProps) {
  const { tab } = await searchParams;
  const activeSubtab = getActiveChild("/general-settings", tab);
  const activeTitle = activeSubtab?.label ?? "School Profile";

  return (
    <AppLayout>
      <div className="space-y-8">
        <SectionHeader
          title={activeSubtab ? `General Settings / ${activeTitle}` : "General Settings"}
          description="School identity, logo, address, and contact placeholders for the registration setup."
          action="Update Settings"
        />
        <SubtabPanel
          parent="General Settings"
          active={activeTitle}
          description="This view reflects the selected settings subtab. The form remains mock-only until backend registration requirements are finalized."
        />
        <RegistrationWorkspace />
      </div>
    </AppLayout>
  );
}
