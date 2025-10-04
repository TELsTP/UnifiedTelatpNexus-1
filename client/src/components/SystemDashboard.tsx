import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ModuleStatus } from "./ModuleStatus";
import { AIAgentOrchestrator } from "./AIAgentOrchestrator";
import { Activity, Database, Network, Server } from "lucide-react";

export function SystemDashboard() {
  return (
    <div className="py-24 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold">System Orchestration Dashboard</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Monitor and manage your unified digital ecosystem with real-time insights
          </p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
            <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
            <TabsTrigger value="modules" data-testid="tab-modules">Modules</TabsTrigger>
            <TabsTrigger value="ai-agents" data-testid="tab-ai-agents">AI Agents</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Portals</CardTitle>
                  <Network className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12</div>
                  <p className="text-xs text-muted-foreground">All systems operational</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">AI Agents Active</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4/6</div>
                  <p className="text-xs text-muted-foreground">Processing requests</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Data Throughput</CardTitle>
                  <Database className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold font-mono">4.2 TB/hr</div>
                  <p className="text-xs text-muted-foreground">M2-3M Quantum Engine</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Connected Institutes</CardTitle>
                  <Server className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">50</div>
                  <p className="text-xs text-muted-foreground">Research collaboration</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="modules" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
                moduleName="Students Portal"
                status="online"
                lastActivity="5 minutes ago"
              />
              <ModuleStatus
                moduleName="Telemedicine Hub"
                status="online"
                lastActivity="1 minute ago"
              />
              <ModuleStatus
                moduleName="Investors Gateway"
                status="online"
                lastActivity="10 minutes ago"
              />
              <ModuleStatus
                moduleName="Research Platform"
                status="processing"
                lastActivity="Active now"
              />
              <ModuleStatus
                moduleName="Global Parks Network"
                status="online"
                lastActivity="3 minutes ago"
              />
            </div>
          </TabsContent>

          <TabsContent value="ai-agents">
            <AIAgentOrchestrator />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
