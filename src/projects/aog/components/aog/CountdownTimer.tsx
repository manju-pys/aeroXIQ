import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { cn } from "../../lib/utils";

interface CountdownTimerProps {
  startTime: Date;
  className?: string;
}

export function CountdownTimer({ startTime, className }: CountdownTimerProps) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const calculateElapsed = () => {
      const now = new Date();
      const diff = Math.floor((now.getTime() - startTime.getTime()) / 1000);
      setElapsed(diff);
    };

    calculateElapsed();
    const interval = setInterval(calculateElapsed, 1000);

    return () => clearInterval(interval);
  }, [startTime]);

  const hours = Math.floor(elapsed / 3600);
  const minutes = Math.floor((elapsed % 3600) / 60);
  const seconds = elapsed % 60;

  const formatNumber = (num: number) => num.toString().padStart(2, "0");

  // Determine urgency based on time
  const isUrgent = hours >= 2;
  const isCritical = hours >= 4;

  return (
    <div
      className={cn(
        "flex items-center gap-2 font-mono text-lg",
        isCritical && "text-status-critical",
        isUrgent && !isCritical && "text-status-urgent",
        !isUrgent && "text-muted-foreground",
        className
      )}
    >
      <Clock className="h-4 w-4" />
      <span className="tabular-nums">
        {formatNumber(hours)}:{formatNumber(minutes)}:{formatNumber(seconds)}
      </span>
      <span className="text-xs text-muted-foreground font-sans">TOG</span>
    </div>
  );
}
