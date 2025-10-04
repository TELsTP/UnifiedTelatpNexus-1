import { PortalCard } from "../PortalCard";
import { GraduationCap } from "lucide-react";

export default function PortalCardExample() {
  return (
    <div className="p-8">
      <PortalCard
        title="Students Portal"
        description="Access academic resources, learning materials, and collaborate with research institutes"
        icon={GraduationCap}
        accentColor="primary"
        onNavigate={() => console.log("Navigate to Students Portal")}
      />
    </div>
  );
}
