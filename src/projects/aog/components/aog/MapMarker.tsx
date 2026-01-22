import {type AOGPriority } from "../../data/mockData";

interface MapMarkerProps {
  priority: AOGPriority;
  isSelected?: boolean;
  onClick?: () => void;
}

export function MapMarker({ priority, isSelected = false, onClick }: MapMarkerProps) {
  const colors = {
    critical: {
      fill: "hsl(var(--status-critical))",
      pulse: "hsl(var(--status-critical) / 0.4)",
    },
    urgent: {
      fill: "hsl(var(--status-urgent))",
      pulse: "hsl(var(--status-urgent) / 0.4)",
    },
    standard: {
      fill: "hsl(var(--status-standard))",
      pulse: "hsl(var(--status-standard) / 0.4)",
    },
  };

  const color = colors[priority];

  return (
    <g
      onClick={onClick}
      style={{ cursor: "pointer" }}
      className="transition-transform hover:scale-125"
    >
      {/* Pulse animation for critical/urgent */}
      {(priority === "critical" || priority === "urgent") && (
        <circle r={isSelected ? 16 : 12} fill={color.pulse} className="animate-ping" />
      )}
      {/* Outer ring */}
      <circle
        r={isSelected ? 14 : 10}
        fill={color.fill}
        stroke="hsl(var(--background))"
        strokeWidth={2}
        opacity={0.9}
      />
      {/* Inner dot */}
      <circle r={isSelected ? 6 : 4} fill="hsl(var(--background))" />
      {/* Selection ring */}
      {isSelected && (
        <circle
          r={18}
          fill="none"
          stroke={color.fill}
          strokeWidth={2}
          strokeDasharray="4 2"
        />
      )}
    </g>
  );
}
