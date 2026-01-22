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
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  Mail,
  Send,
  Star,
  Clock,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";
import { useVendorRFQStore, useVendorStore,type VendorRFQ } from "../../stores/dataStore";
import { toast } from "sonner";

interface VendorRFQDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  rfqId: string;
  partNumber: string;
  quantity: number;
  onVendorSelected?: (vendorRFQ: VendorRFQ) => void;
}

export function VendorRFQDialog({
  open,
  onOpenChange,
  rfqId,
  partNumber,
  quantity,
  onVendorSelected,
}: VendorRFQDialogProps) {
  const { vendors } = useVendorStore();
  const { vendorRFQs, addVendorRFQ, recordVendorResponse, sendFollowUp, markNoResponse } = useVendorRFQStore();
  const [selectedVendor, setSelectedVendor] = useState("");
  const [message, setMessage] = useState(`Request for Quote\n\nPart Number: ${partNumber}\nQuantity Required: ${quantity}\n\nPlease provide your best pricing and lead time.`);
  
  // Get existing vendor RFQs for this RFQ
  const existingVRFQs = vendorRFQs.filter(v => v.rfqId === rfqId);
  
  // Simulate vendor response
  const [simulatePrice, setSimulatePrice] = useState("");
  const [simulateLeadTime, setSimulateLeadTime] = useState("");
  const [selectedVRFQ, setSelectedVRFQ] = useState<VendorRFQ | null>(null);

  const handleSendRFQ = () => {
    if (!selectedVendor) {
      toast.error("Please select a vendor");
      return;
    }
    const vendor = vendors.find(v => v.id === selectedVendor);
    if (!vendor) return;

    addVendorRFQ({
      rfqId,
      vendorId: vendor.id,
      vendorName: vendor.name,
      partNumber,
      quantity,
    });
    toast.success(`RFQ sent to ${vendor.name}`);
    setSelectedVendor("");
  };

  const handleRecordResponse = () => {
    if (!selectedVRFQ || !simulatePrice || !simulateLeadTime) {
      toast.error("Please fill in price and lead time");
      return;
    }
    const price = parseFloat(simulatePrice);
    const confidenceScore = Math.floor(Math.random() * 20) + 80; // 80-100
    recordVendorResponse(selectedVRFQ.id, price, simulateLeadTime, confidenceScore);
    toast.success("Vendor response recorded");
    setSelectedVRFQ(null);
    setSimulatePrice("");
    setSimulateLeadTime("");
  };

  const handleFollowUp = (vrfq: VendorRFQ) => {
    sendFollowUp(vrfq.id);
    toast.info(`Follow-up sent to ${vrfq.vendorName}`);
  };

  const handleMarkNoResponse = (vrfq: VendorRFQ) => {
    markNoResponse(vrfq.id);
    toast.warning(`${vrfq.vendorName} marked as no response`);
  };

  const getStatusBadge = (status: VendorRFQ['status']) => {
    switch (status) {
      case "Pending":
        return <Badge className="bg-muted text-muted-foreground">Pending</Badge>;
      case "Sent":
        return <Badge className="bg-primary/10 text-primary border-primary/20">Sent</Badge>;
      case "Replied":
        return <Badge className="bg-success/10 text-success border-success/20">Replied</Badge>;
      case "No Response":
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20">No Response</Badge>;
      case "Follow-up Sent":
        return <Badge className="bg-warning/10 text-warning border-warning/20">Follow-up Sent</Badge>;
      default:
        return null;
    }
  };

  // Find best offer
  const repliedVRFQs = existingVRFQs.filter(v => v.status === "Replied" && v.quotedPrice);
  const bestOffer = repliedVRFQs.length > 0 
    ? repliedVRFQs.reduce((best, curr) => 
        (curr.confidenceScore || 0) > (best.confidenceScore || 0) ? curr : best
      )
    : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-primary" />
            Vendor RFQ Management - {rfqId}
          </DialogTitle>
          <DialogDescription>
            Send RFQs to vendors and track their responses
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Send New RFQ */}
          <div className="rounded-lg border border-border p-4 space-y-3">
            <h4 className="font-medium text-foreground">Send RFQ to Vendor</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Select Vendor</Label>
                <Select value={selectedVendor} onValueChange={setSelectedVendor}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose vendor..." />
                  </SelectTrigger>
                  <SelectContent>
                    {vendors.filter(v => v.status !== "Inactive").map((vendor) => (
                      <SelectItem key={vendor.id} value={vendor.id}>
                        {vendor.name} ({vendor.category})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Part Details</Label>
                <div className="text-sm text-muted-foreground">
                  <p>Part: <span className="font-mono font-medium text-foreground">{partNumber}</span></p>
                  <p>Qty: <span className="font-medium text-foreground">{quantity}</span></p>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Message</Label>
              <Textarea 
                value={message} 
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
              />
            </div>
            <Button onClick={handleSendRFQ} className="gap-2">
              <Send className="h-4 w-4" />
              Send RFQ
            </Button>
          </div>

          {/* Existing Vendor RFQs */}
          {existingVRFQs.length > 0 && (
            <div className="rounded-lg border border-border">
              <div className="p-3 border-b border-border">
                <h4 className="font-medium text-foreground">Vendor Responses</h4>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Sent</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Lead Time</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {existingVRFQs.map((vrfq) => (
                    <TableRow key={vrfq.id} className={bestOffer?.id === vrfq.id ? "bg-success/5" : ""}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {bestOffer?.id === vrfq.id && (
                            <Star className="h-4 w-4 text-success" />
                          )}
                          {vrfq.vendorName}
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(vrfq.status)}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {vrfq.sentAt}
                      </TableCell>
                      <TableCell>
                        {vrfq.quotedPrice ? (
                          <span className="font-medium">${vrfq.quotedPrice.toFixed(2)}</span>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {vrfq.leadTime ? (
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {vrfq.leadTime}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {vrfq.confidenceScore ? (
                          <span className={`font-medium ${
                            vrfq.confidenceScore >= 85 ? "text-success" :
                            vrfq.confidenceScore >= 70 ? "text-warning" :
                            "text-destructive"
                          }`}>
                            {vrfq.confidenceScore}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {vrfq.status === "Sent" && (
                            <>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setSelectedVRFQ(vrfq)}
                              >
                                <CheckCircle2 className="h-3 w-3" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleFollowUp(vrfq)}
                              >
                                <RefreshCw className="h-3 w-3" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleMarkNoResponse(vrfq)}
                              >
                                <AlertTriangle className="h-3 w-3" />
                              </Button>
                            </>
                          )}
                          {vrfq.status === "Follow-up Sent" && (
                            <>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setSelectedVRFQ(vrfq)}
                              >
                                <CheckCircle2 className="h-3 w-3" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleMarkNoResponse(vrfq)}
                              >
                                <AlertTriangle className="h-3 w-3" />
                              </Button>
                            </>
                          )}
                          {vrfq.status === "Replied" && onVendorSelected && (
                            <Button
                              size="sm"
                              variant="default"
                              onClick={() => onVendorSelected(vrfq)}
                            >
                              Select
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          {/* Simulate Response Form */}
          {selectedVRFQ && (
            <div className="rounded-lg border border-primary/20 bg-primary/5 p-4 space-y-3">
              <h4 className="font-medium text-foreground flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                Record Response from {selectedVRFQ.vendorName}
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Quoted Price ($)</Label>
                  <Input
                    type="number"
                    value={simulatePrice}
                    onChange={(e) => setSimulatePrice(e.target.value)}
                    placeholder="Enter price..."
                  />
                </div>
                <div className="space-y-2">
                  <Label>Lead Time</Label>
                  <Input
                    value={simulateLeadTime}
                    onChange={(e) => setSimulateLeadTime(e.target.value)}
                    placeholder="e.g., 7 days"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleRecordResponse}>Record Response</Button>
                <Button variant="outline" onClick={() => setSelectedVRFQ(null)}>Cancel</Button>
              </div>
            </div>
          )}

          {/* Best Offer Summary */}
          {bestOffer && (
            <div className="rounded-lg border border-success/20 bg-success/10 p-4">
              <h4 className="font-medium text-success flex items-center gap-2">
                <Star className="h-4 w-4" />
                Best Offer: {bestOffer.vendorName}
              </h4>
              <div className="mt-2 grid grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Price:</span>
                  <span className="ml-2 font-medium text-foreground">${bestOffer.quotedPrice?.toFixed(2)}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Lead Time:</span>
                  <span className="ml-2 font-medium text-foreground">{bestOffer.leadTime}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Confidence:</span>
                  <span className="ml-2 font-medium text-foreground">{bestOffer.confidenceScore}%</span>
                </div>
              </div>
            </div>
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
