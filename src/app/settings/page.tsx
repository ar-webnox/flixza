import type { Metadata } from "next";
import { PageHeader } from "@/components/catalog/PageHeader";
import { SettingsView } from "@/components/settings/SettingsView";

export const metadata: Metadata = { title: "Preferences", description: "Theme, display, browsing defaults and privacy controls for FLIXZA." };

export default function SettingsPage() {
  return (
    <>
      <PageHeader eyebrow="Your account" title="Preferences" description="Make FLIXZA yours. Everything here is saved on this device and there is no account yet." />
      <div className="pb-4">
        <SettingsView />
      </div>
    </>
  );
}
