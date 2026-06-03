import AppShell from "@/components/layout/AppShell";
import OnyxTutorWorkspace from "@/components/tutor/OnyxTutorWorkspace";

export default function TutorPage() {
  return (
    <AppShell>
      <div className="pb-16">
        <OnyxTutorWorkspace />
      </div>
    </AppShell>
  );
}
