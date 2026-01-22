import { cn } from "../../lib/utils";
import {type  LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    positive: boolean;
  };
  variant?: "default" | "critical" | "urgent" | "success";
}

export function StatsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  variant = "default",
}: StatsCardProps) {
  const variantClasses = {
    default: "bg-card border-border",
    critical: "bg-status-critical/10 border-status-critical/30",
    urgent: "bg-status-urgent/10 border-status-urgent/30",
    success: "bg-status-success/10 border-status-success/30",
  };

  const iconClasses = {
    default: "text-primary",
    critical: "text-status-critical",
    urgent: "text-status-urgent",
    success: "text-status-success",
  };

  return (
    <div
      className={cn(
        "rounded-lg border p-4 transition-all hover:shadow-lg",
        variantClasses[variant]
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold text-foreground">{value}</p>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
          {trend && (
            <p
              className={cn(
                "text-xs font-medium",
                trend.positive ? "text-status-success" : "text-status-critical"
              )}
            >
              {trend.positive ? "↑" : "↓"} {trend.value}
            </p>
          )}
        </div>
        <div
          className={cn(
            "h-10 w-10 rounded-lg flex items-center justify-center",
            variant === "default" ? "bg-primary/10" : `bg-${variant}/20`
          )}
        >
          <Icon className={cn("h-5 w-5", iconClasses[variant])} />
        </div>
      </div>
    </div>
  );
}
