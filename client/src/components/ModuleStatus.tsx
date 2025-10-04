import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, AlertCircle, CheckCircle2, Clock } from "lucide-react";

type ModuleStatusProps = {
  moduleName: string;
  status: "online" | "processing" | "offline" | "error";
  lastActivity?: string;
  metrics?: {
    label: string;
    value: string;
  }[];
};

const statusConfig = {
  online: { icon: CheckCircle2, color: "text-green-500", bg: "bg-green-500/10", label: "Online" },
  processing: { icon: Activity, color: "text-blue-500", bg: "bg-blue-500/10", label: "Processing" },
  offline: { icon: Clock, color: "text-gray-500", bg: "bg-gray-500/10", label: "Offline" },
  error: { icon: AlertCircle, color: "text-red-500", bg: "bg-red-500/10", label: "Error" },
};

export function ModuleStatus({ moduleName, status, lastActivity, metrics }: ModuleStatusProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-medium">{moduleName}</CardTitle>
          <Badge variant="outline" className={`${config.bg} border-0`}>
            <Icon className={`h-3 w-3 mr-1 ${config.color}`} />
            <span className={config.color}>{config.label}</span>
          </Badge>
        </div>
      </CardHeader>
      {(lastActivity || metrics) && (
        <CardContent className="space-y-2">
          {lastActivity && (
            <p className="text-xs text-muted-foreground">Last activity: {lastActivity}</p>
          )}
          {metrics && (
            <div className="grid grid-cols-2 gap-2">
              {metrics.map((metric, idx) => (
                <div key={idx} className="space-y-1">
                  <p className="text-xs text-muted-foreground">{metric.label}</p>
                  <p className="text-sm font-mono font-medium">{metric.value}</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
}
