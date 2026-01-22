import { type AOGRequest } from "../../data/mockData";
import { StatusBadge } from "./StatusBadge";
import { CountdownTimer } from "./CountdownTimer";
import { Card,CardContent,CardHeader } from "../ui/card";
import { Button } from "../ui/button";
import { MapPin, Plane, Wrench, Package, ChevronRight, CheckCircle, Send, X } from "lucide-react";
import { cn } from "../../lib/utils";

interface AOGRequestCardProps {
  request: AOGRequest;
  onAccept?: (id: string) => void;
  onDecline?: (id: string) => void;
  onViewDetails?: (id: string) => void;
}

export function AOGRequestCard({ request, onAccept, onDecline, onViewDetails }: AOGRequestCardProps) {
  const isPending = request.status === "pending";

  return (
    <Card
      className={cn(
        "border transition-all duration-200 hover:border-primary/50",
        request.priority === "critical" && "border-status-critical/50 glow-critical",
        request.priority === "urgent" && "border-status-urgent/50"
      )}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <StatusBadge priority={request.priority} pulse={request.priority === "critical"} />
            <span className="text-lg font-bold text-foreground">{request.id}</span>
          </div>
          <CountdownTimer startTime={request.createdAt} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Aircraft & Location Info */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Plane className="h-4 w-4" />
              <span>Aircraft</span>
            </div>
            <div className="font-semibold text-foreground">{request.tailNumber}</div>
            <div className="text-sm text-muted-foreground">{request.aircraftType}</div>
            <div className="text-sm text-muted-foreground">{request.operator}</div>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <MapPin className="h-4 w-4" />
              <span>Location</span>
            </div>
            <div className="font-semibold text-foreground text-2xl">{request.location}</div>
            <div className="text-sm text-muted-foreground">{request.locationName}</div>
          </div>
        </div>

        {/* Part Info */}
        <div className="bg-secondary/50 rounded-lg p-3 space-y-2">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Package className="h-4 w-4" />
            <span>{request.ataChapter}</span>
          </div>
          <div className="font-mono text-sm text-primary">{request.partNumber}</div>
          <div className="font-medium text-foreground">{request.partDescription}</div>
        </div>

        {/* Fault Description */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Wrench className="h-4 w-4" />
            <span>Fault Description</span>
          </div>
          <p className="text-sm text-foreground">{request.faultDescription}</p>
          {request.melReference && (
            <p className="text-xs text-muted-foreground">Ref: {request.melReference}</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-2 border-t border-border">
          {isPending ? (
            <>
              <Button
                size="sm"
                className="flex-1 bg-status-success hover:bg-status-success/90"
                onClick={() => onAccept?.(request.id)}
              >
                <CheckCircle className="h-4 w-4 mr-1" />
                Accept & Quote
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                onClick={() => onDecline?.(request.id)}
              >
                <X className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Send className="h-4 w-4" />
              <span>Quote {request.status}</span>
            </div>
          )}
          <Button
            size="sm"
            variant="ghost"
            className="ml-auto"
            onClick={() => onViewDetails?.(request.id)}
          >
            Details
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
