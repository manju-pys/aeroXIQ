import { cn } from "../../lib/utils";
import { type AOGPriority } from "../../data/mockData";

interface StatusBadgeProps {
  priority: AOGPriority;
  size?: "sm" | "md" | "lg";
  pulse?: boolean;
}

export function StatusBadge({ priority, size = "md", pulse = false }: StatusBadgeProps) {
  const baseClasses = "inline-flex items-center font-semibold uppercase tracking-wide rounded-full";
  
  const sizeClasses = {
    sm: "px-2 py-0.5 text-[10px]",
    md: "px-2.5 py-1 text-xs",
    lg: "px-3 py-1.5 text-sm",
  };

  const priorityClasses = {
    critical: "bg-status-critical text-status-critical-foreground",
    urgent: "bg-status-urgent text-status-urgent-foreground",
    standard: "bg-status-standard text-status-standard-foreground",
  };

  return (
    <span
      className={cn(
        baseClasses,
        sizeClasses[size],
        priorityClasses[priority],
        pulse && priority === "critical" && "animate-pulse"
      )}
    >
      {priority === "critical" && (
        <span className="relative flex h-1.5 w-1.5 mr-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-current"></span>
        </span>
      )}
      {priority}
    </span>
  );
}
