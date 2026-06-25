import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export function KpiCard({
  title,
  value,
  hint,
  icon: Icon,
  tone = "default",
  trend,
}: {
  title: string;
  value: string | number;
  hint?: string;
  icon?: LucideIcon;
  tone?: "default" | "success" | "warning" | "destructive" | "info" | "gold" | "primary";
  trend?: { value: number; positive?: boolean };
}) {
  const tones: Record<string, string> = {
    default: "bg-card",
    primary: "bg-gradient-primary text-primary-foreground border-0",
    success: "bg-success/5 border-success/20",
    warning: "bg-warning/5 border-warning/30",
    destructive: "bg-destructive/5 border-destructive/20",
    info: "bg-info/5 border-info/20",
    gold: "bg-gold/5 border-gold/30",
  };
  const iconTones: Record<string, string> = {
    default: "text-muted-foreground",
    primary: "text-primary-foreground/80",
    success: "text-success",
    warning: "text-warning-foreground",
    destructive: "text-destructive",
    info: "text-info",
    gold: "text-gold",
  };
  return (
    <Card className={cn("relative overflow-hidden p-5", tones[tone])}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className={cn("text-xs font-medium", tone === "primary" ? "text-primary-foreground/80" : "text-muted-foreground")}>
            {title}
          </p>
          <p className="mt-2 text-2xl font-bold tabular-nums">{value}</p>
          {hint && (
            <p className={cn("mt-1 text-xs", tone === "primary" ? "text-primary-foreground/70" : "text-muted-foreground")}>
              {hint}
            </p>
          )}
        </div>
        {Icon && (
          <div className={cn("rounded-lg p-2", tone === "primary" ? "bg-white/10" : "bg-muted/50")}>
            <Icon className={cn("h-5 w-5", iconTones[tone])} />
          </div>
        )}
      </div>
      {trend && (
        <div className={cn("mt-3 text-xs font-medium", trend.positive ? "text-success" : "text-destructive")}>
          {trend.positive ? "▲" : "▼"} {Math.abs(trend.value)}%
        </div>
      )}
    </Card>
  );
}
