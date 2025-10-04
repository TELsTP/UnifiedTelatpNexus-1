import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, LucideIcon } from "lucide-react";

type PortalCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  accentColor?: string;
  onNavigate?: () => void;
};

export function PortalCard({
  title,
  description,
  icon: Icon,
  accentColor = "primary",
  onNavigate,
}: PortalCardProps) {
  return (
    <Card className="hover-elevate transition-all cursor-pointer" onClick={onNavigate}>
      <CardHeader className="space-y-3">
        <div className={`w-12 h-12 rounded-lg bg-${accentColor}/10 flex items-center justify-center`}>
          <Icon className={`h-6 w-6 text-${accentColor}`} />
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Button variant="ghost" className="w-full justify-between group" data-testid={`button-portal-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          Access Portal
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </CardContent>
    </Card>
  );
}
