import {  type AOGRequest } from "../../data/mockData";
import { StatusBadge } from "./StatusBadge";
import { CountdownTimer } from "./CountdownTimer";
import { Button } from "../ui/button";
import { Card,CardContent,CardHeader,CardTitle } from "../ui/card";
import { Separator } from "../ui/separator";
import {
  Plane,
  MapPin,
  Clock,
  FileText,
  Package,
  X,
  CheckCircle,
  XCircle,
  MessageSquare,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

interface AOGDetailPanelProps {
  request: AOGRequest;
  onClose: () => void;
}

export function AOGDetailPanel({ request, onClose }: AOGDetailPanelProps) {
  const navigate = useNavigate();

  const handleSubmitQuote = () => {
    toast.success(`Preparing quote for ${request.id}`, {
      description: "Redirecting to quote submission...",
    });
    navigate("/quotes");
  };

  const handleMessage = () => {
    toast.info("Message sent to operator", {
      description: `Request for more information on ${request.id}`,
    });
  };

  const handleDecline = () => {
    toast.error(`Request ${request.id} declined`, {
      description: "The operator will be notified.",
    });
    onClose();
  };

  return (
    <Card className="w-full max-w-md bg-card/95 backdrop-blur border-border shadow-2xl">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <CardTitle className="text-lg">{request.id}</CardTitle>
              <StatusBadge priority={request.priority} />
            </div>
            <p className="text-sm text-muted-foreground">{request.operator}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Aircraft Info */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <Plane className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Aircraft</p>
              <p className="text-sm font-medium">{request.tailNumber}</p>
              <p className="text-xs text-muted-foreground">{request.aircraftType}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Location</p>
              <p className="text-sm font-medium">{request.location}</p>
              <p className="text-xs text-muted-foreground">{request.locationName}</p>
            </div>
          </div>
        </div>

        <Separator />

        {/* Time on Ground */}
        <div className="flex items-center justify-between bg-background/50 rounded-lg p-3">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-status-critical" />
            <span className="text-sm">Time on Ground</span>
          </div>
          <CountdownTimer startTime={request.createdAt} />
        </div>

        <Separator />

        {/* Part Request */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Package className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Part Requested</span>
          </div>
          <div className="bg-background/50 rounded-lg p-3">
            <p className="text-sm font-mono">{request.partNumber}</p>
            <p className="text-sm text-muted-foreground">{request.partDescription}</p>
            <p className="text-xs text-muted-foreground mt-1">{request.ataChapter}</p>
          </div>
        </div>

        {/* Fault Description */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Fault Description</span>
          </div>
          <p className="text-sm text-muted-foreground bg-background/50 rounded-lg p-3">
            {request.faultDescription}
          </p>
          {request.melReference && (
            <p className="text-xs text-muted-foreground">
              Reference: {request.melReference}
            </p>
          )}
        </div>

        <Separator />

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button
            className="flex-1 bg-primary hover:bg-primary/90"
            onClick={handleSubmitQuote}
          >
            <CheckCircle className="h-4 w-4 mr-2" />
            Submit Quote
          </Button>
          <Button variant="outline" size="icon" onClick={handleMessage}>
            <MessageSquare className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={handleDecline}>
            <XCircle className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
