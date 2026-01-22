import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Truck,
  Package,
  MapPin,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Bell,
  Plus,
} from "lucide-react";
import { useShipmentStore, type Shipment } from "../../stores/dataStore";
import { toast } from "sonner";

interface ShipmentTrackingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  orderId: string;
  shipment?: Shipment;
  onNotifyCustomer?: (message: string) => void;
}

export function ShipmentTrackingDialog({
  open,
  onOpenChange,
  orderId,
  shipment,
  onNotifyCustomer,
}: ShipmentTrackingDialogProps) {
  const { addShipment, updateShipment, addTrackingEvent, markDelivered, markDelayed } = useShipmentStore();
  
  const [trackingNumber, setTrackingNumber] = useState(shipment?.trackingNumber || "");
  const [carrierName, setCarrierName] = useState(shipment?.carrierName || "");
  const [estimatedDelivery, setEstimatedDelivery] = useState(shipment?.estimatedDelivery || "");
  
  // New tracking event
  const [newEventLocation, setNewEventLocation] = useState("");
  const [newEventDescription, setNewEventDescription] = useState("");

  const handleCreateShipment = () => {
    if (!trackingNumber || !carrierName || !estimatedDelivery) {
      toast.error("Please fill in all fields");
      return;
    }
    addShipment({
      orderId,
      trackingNumber,
      carrierName,
      estimatedDelivery,
      status: "Pending",
    });
    toast.success("Shipment created");
  };

  const handleAddEvent = () => {
    if (!shipment || !newEventLocation || !newEventDescription) {
      toast.error("Please fill in event details");
      return;
    }
    const now = new Date();
    const timestamp = now.toLocaleDateString('en-US', { 
      month: 'short', day: 'numeric', year: 'numeric', 
      hour: '2-digit', minute: '2-digit' 
    });
    addTrackingEvent(shipment.id, {
      timestamp,
      location: newEventLocation,
      description: newEventDescription,
    });
    setNewEventLocation("");
    setNewEventDescription("");
    toast.success("Tracking event added");
  };

  const handleMarkDelivered = () => {
    if (!shipment) return;
    markDelivered(shipment.id);
    toast.success("Order marked as delivered");
    if (onNotifyCustomer) {
      onNotifyCustomer("Your order has been delivered.");
    }
  };

  const handleMarkDelayed = () => {
    if (!shipment) return;
    const newDate = prompt("Enter new estimated delivery date:");
    if (newDate) {
      markDelayed(shipment.id, newDate);
      toast.warning("Order marked as delayed");
      if (onNotifyCustomer) {
        onNotifyCustomer(`Your order has been delayed. New estimated delivery: ${newDate}`);
      }
    }
  };

  const getStatusBadge = (status: Shipment['status']) => {
    switch (status) {
      case "Pending":
        return <Badge className="bg-muted text-muted-foreground"><Clock className="h-3 w-3 mr-1" />Pending</Badge>;
      case "In Transit":
        return <Badge className="bg-primary/10 text-primary border-primary/20"><Truck className="h-3 w-3 mr-1" />In Transit</Badge>;
      case "Out for Delivery":
        return <Badge className="bg-warning/10 text-warning border-warning/20"><Package className="h-3 w-3 mr-1" />Out for Delivery</Badge>;
      case "Delivered":
        return <Badge className="bg-success/10 text-success border-success/20"><CheckCircle2 className="h-3 w-3 mr-1" />Delivered</Badge>;
      case "Delayed":
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20"><AlertTriangle className="h-3 w-3 mr-1" />Delayed</Badge>;
      case "Exception":
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20"><AlertTriangle className="h-3 w-3 mr-1" />Exception</Badge>;
      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5 text-primary" />
            Shipment Tracking - {orderId}
          </DialogTitle>
          <DialogDescription>
            Track shipment status and delivery progress
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {!shipment ? (
            // Create new shipment
            <div className="rounded-lg border border-border p-4 space-y-4">
              <h4 className="font-medium text-foreground">Create Shipment</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Carrier</Label>
                  <Select value={carrierName} onValueChange={setCarrierName}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select carrier..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UPS">UPS</SelectItem>
                      <SelectItem value="FedEx">FedEx</SelectItem>
                      <SelectItem value="DHL">DHL</SelectItem>
                      <SelectItem value="USPS">USPS</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Tracking Number</Label>
                  <Input
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    placeholder="Enter tracking number..."
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Estimated Delivery</Label>
                <Input
                  value={estimatedDelivery}
                  onChange={(e) => setEstimatedDelivery(e.target.value)}
                  placeholder="e.g., Jan 25, 2026"
                />
              </div>
              <Button onClick={handleCreateShipment} className="gap-2">
                <Plus className="h-4 w-4" />
                Create Shipment
              </Button>
            </div>
          ) : (
            <>
              {/* Shipment Summary */}
              <div className="rounded-lg border border-border p-4">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-medium text-foreground">Shipment Details</h4>
                  {getStatusBadge(shipment.status)}
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Carrier:</span>
                    <span className="ml-2 font-medium text-foreground">{shipment.carrierName}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Tracking:</span>
                    <span className="ml-2 font-mono text-foreground">{shipment.trackingNumber}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Est. Delivery:</span>
                    <span className="ml-2 font-medium text-foreground">{shipment.estimatedDelivery}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Last Update:</span>
                    <span className="ml-2 text-foreground">{shipment.lastUpdate}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              {shipment.status !== "Delivered" && (
                <div className="flex gap-2">
                  <Button onClick={handleMarkDelivered} className="gap-2" variant="default">
                    <CheckCircle2 className="h-4 w-4" />
                    Mark Delivered
                  </Button>
                  <Button onClick={handleMarkDelayed} variant="destructive" className="gap-2">
                    <AlertTriangle className="h-4 w-4" />
                    Mark Delayed
                  </Button>
                  <Button 
                    onClick={() => onNotifyCustomer?.("Shipping update for your order.")} 
                    variant="outline" 
                    className="gap-2"
                  >
                    <Bell className="h-4 w-4" />
                    Notify Customer
                  </Button>
                </div>
              )}

              {/* Add Tracking Event */}
              {shipment.status !== "Delivered" && (
                <div className="rounded-lg border border-dashed border-border p-4 space-y-3">
                  <h4 className="text-sm font-medium text-foreground">Add Tracking Event</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Location</Label>
                      <Input
                        value={newEventLocation}
                        onChange={(e) => setNewEventLocation(e.target.value)}
                        placeholder="City, State"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Input
                        value={newEventDescription}
                        onChange={(e) => setNewEventDescription(e.target.value)}
                        placeholder="Event description..."
                      />
                    </div>
                  </div>
                  <Button onClick={handleAddEvent} size="sm" variant="outline" className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Event
                  </Button>
                </div>
              )}

              {/* Tracking Timeline */}
              <div className="rounded-lg border border-border p-4">
                <h4 className="font-medium text-foreground mb-4">Tracking History</h4>
                <div className="space-y-4">
                  {shipment.events.map((event, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`h-3 w-3 rounded-full ${
                          index === 0 ? "bg-primary" : "bg-muted"
                        }`} />
                        {index < shipment.events.length - 1 && (
                          <div className="w-px h-full bg-border" />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="h-3 w-3 text-muted-foreground" />
                          <span className="font-medium text-foreground">{event.location}</span>
                        </div>
                        <p className="text-sm text-foreground mt-1">{event.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">{event.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
