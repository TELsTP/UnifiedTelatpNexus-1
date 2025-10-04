import { ModuleStatus } from "../ModuleStatus";

export default function ModuleStatusExample() {
  return (
    <div className="p-8 space-y-4 max-w-md">
      <ModuleStatus
        moduleName="M2-3M Quantum Engine"
        status="online"
        lastActivity="2 minutes ago"
        metrics={[
          { label: "Processing", value: "4.2 TB/hr" },
          { label: "Institutes", value: "50" },
        ]}
      />
      <ModuleStatus
        moduleName="AI Research Agent"
        status="processing"
        lastActivity="Active now"
      />
    </div>
  );
}
