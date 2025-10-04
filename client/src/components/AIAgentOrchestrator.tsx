import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Brain, Sparkles, Zap } from "lucide-react";

type AIAgent = {
  id: string;
  name: string;
  status: "active" | "idle" | "offline";
  task?: string;
};

export function AIAgentOrchestrator() {
  const agents: AIAgent[] = [
    { id: "1", name: "OpenAI GPT-4", status: "active", task: "Processing research data" },
    { id: "2", name: "Claude Sonnet", status: "active", task: "Code development" },
    { id: "3", name: "Gemini Pro", status: "idle" },
    { id: "4", name: "Perplexity", status: "active", task: "Research synthesis" },
    { id: "5", name: "Manus", status: "offline" },
    { id: "6", name: "DeepSeek", status: "idle" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500";
      case "idle":
        return "bg-yellow-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-xl flex items-center gap-2">
          <Brain className="h-5 w-5" />
          AI Agent Orchestration
        </CardTitle>
        <Button size="sm" variant="outline" data-testid="button-manage-agents">
          <Sparkles className="h-4 w-4 mr-2" />
          Manage Agents
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          {agents.map((agent) => (
            <div
              key={agent.id}
              className="flex items-center justify-between p-3 rounded-lg border hover-elevate"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="h-10 w-10 bg-muted">
                    <AvatarFallback>
                      <Zap className="h-5 w-5" />
                    </AvatarFallback>
                  </Avatar>
                  <div
                    className={`absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-card ${getStatusColor(agent.status)}`}
                  />
                </div>
                <div>
                  <p className="font-medium text-sm">{agent.name}</p>
                  {agent.task ? (
                    <p className="text-xs text-muted-foreground">{agent.task}</p>
                  ) : (
                    <Badge variant="outline" className="text-xs">
                      {agent.status}
                    </Badge>
                  )}
                </div>
              </div>
              {agent.status === "active" && (
                <div className="flex items-center gap-1">
                  <div className="h-1 w-1 rounded-full bg-green-500 animate-pulse" />
                  <div className="h-1 w-1 rounded-full bg-green-500 animate-pulse delay-100" />
                  <div className="h-1 w-1 rounded-full bg-green-500 animate-pulse delay-200" />
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
