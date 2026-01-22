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
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  MessageSquare,
  Send,
} from "lucide-react";
import { type RFQ } from "../../stores/dataStore";
import { toast } from "sonner";

interface ValidationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  rfq: RFQ | null;
  onValidate: (id: string, status: RFQ['validationStatus'], notes?: string) => void;
  onRequestClarification: (id: string, notes: string) => void;
  onInventoryCheck: (rfqId: string, parts: string[], quantity: number) => void;
}

export function ValidationDialog({
  open,
  onOpenChange,
  rfq,
  onValidate,
  onRequestClarification,
  onInventoryCheck,
}: ValidationDialogProps) {
  const [clarificationNotes, setClarificationNotes] = useState("");
  const [validationNotes, setValidationNotes] = useState("");

  if (!rfq) return null;

  const handleMarkValid = () => {
    onValidate(rfq.id, "Valid", validationNotes || undefined);
    toast.success("RFQ marked as valid");
    onOpenChange(false);
  };

  const handleMarkInvalid = () => {
    if (!validationNotes) {
      toast.error("Please provide a reason for marking as invalid");
      return;
    }
    onValidate(rfq.id, "Invalid", validationNotes);
    toast.error("RFQ marked as invalid");
    onOpenChange(false);
  };

  const handleRequestClarification = () => {
    if (!clarificationNotes) {
      toast.error("Please provide details about what needs clarification");
      return;
    }
    onRequestClarification(rfq.id, clarificationNotes);
    toast.info("Clarification request sent to customer");
    onOpenChange(false);
  };

  const handleCheckInventory = () => {
    onInventoryCheck(rfq.id, rfq.parts, rfq.quantity);
    onOpenChange(false);
  };

  const getValidationBadge = (status: RFQ['validationStatus']) => {
    switch (status) {
      case "Valid":
        return <Badge className="bg-success/10 text-success border-success/20 gap-1"><CheckCircle2 className="h-3 w-3" />Valid</Badge>;
      case "Invalid":
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20 gap-1"><XCircle className="h-3 w-3" />Invalid</Badge>;
      case "Pending Clarification":
        return <Badge className="bg-warning/10 text-warning border-warning/20 gap-1"><AlertTriangle className="h-3 w-3" />Pending Clarification</Badge>;
      case "Not Validated":
        return <Badge className="bg-muted text-muted-foreground gap-1">Not Validated</Badge>;
      default:
        return null;
    }
  };

  // Validation checks
  const checks = [
    { name: "Customer Identified", passed: !!rfq.customer },
    { name: "Part Numbers Present", passed: rfq.parts.length > 0 },
    { name: "Quantity Specified", passed: rfq.quantity > 0 },
    { name: "Due Date Set", passed: !!rfq.dueDate },
    { name: "Priority Assigned", passed: !!rfq.priority },
  ];

  const allChecksPassed = checks.every(c => c.passed);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            Validate Enquiry - {rfq.id}
          </DialogTitle>
          <DialogDescription>
            Review and validate the RFQ data before processing
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Current Status */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Current Status</span>
            {getValidationBadge(rfq.validationStatus)}
          </div>

          {/* Existing Notes */}
          {rfq.validationNotes && (
            <div className="rounded-lg border border-warning/20 bg-warning/10 p-3">
              <p className="text-sm text-warning font-medium mb-1">Previous Notes:</p>
              <p className="text-sm text-foreground">{rfq.validationNotes}</p>
            </div>
          )}

          {/* Validation Checks */}
          <div className="rounded-lg border border-border p-4">
            <h4 className="font-medium text-foreground mb-3">Validation Checks</h4>
            <div className="space-y-2">
              {checks.map((check) => (
                <div key={check.name} className="flex items-center gap-2">
                  {check.passed ? (
                    <CheckCircle2 className="h-4 w-4 text-success" />
                  ) : (
                    <XCircle className="h-4 w-4 text-destructive" />
                  )}
                  <span className={`text-sm ${check.passed ? "text-foreground" : "text-destructive"}`}>
                    {check.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RFQ Summary */}
          <div className="rounded-lg border border-border p-4">
            <h4 className="font-medium text-foreground mb-3">RFQ Summary</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Customer:</span>
                <span className="text-foreground">{rfq.customer}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Parts:</span>
                <span className="font-mono text-foreground">{rfq.parts.join(", ")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Quantity:</span>
                <span className="text-foreground">{rfq.quantity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Priority:</span>
                <span className={`font-medium ${
                  rfq.priority === "High" ? "text-destructive" :
                  rfq.priority === "Medium" ? "text-warning" :
                  "text-muted-foreground"
                }`}>{rfq.priority}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Due Date:</span>
                <span className="text-foreground">{rfq.dueDate}</span>
              </div>
            </div>
          </div>

          {/* Actions based on status */}
          {rfq.validationStatus !== "Valid" && (
            <>
              {/* Validation Notes */}
              <div className="space-y-2">
                <Label>Validation Notes (Optional)</Label>
                <Textarea
                  value={validationNotes}
                  onChange={(e) => setValidationNotes(e.target.value)}
                  placeholder="Add notes about this validation..."
                  rows={2}
                />
              </div>

              {/* Request Clarification */}
              <div className="rounded-lg border border-dashed border-border p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                  <h4 className="text-sm font-medium text-foreground">Request Clarification</h4>
                </div>
                <Textarea
                  value={clarificationNotes}
                  onChange={(e) => setClarificationNotes(e.target.value)}
                  placeholder="What information is missing or unclear? This will be sent to the customer..."
                  rows={3}
                />
                <Button 
                  onClick={handleRequestClarification} 
                  variant="secondary"
                  className="gap-2"
                  disabled={!clarificationNotes}
                >
                  <Send className="h-4 w-4" />
                  Send Clarification Request
                </Button>
              </div>
            </>
          )}
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          {rfq.validationStatus !== "Valid" && (
            <>
              <Button 
                variant="destructive" 
                onClick={handleMarkInvalid}
                className="gap-2"
              >
                <XCircle className="h-4 w-4" />
                Mark Invalid
              </Button>
              <Button 
                onClick={handleMarkValid}
                className="gap-2"
                disabled={!allChecksPassed}
              >
                <CheckCircle2 className="h-4 w-4" />
                Mark Valid
              </Button>
              <Button
                onClick={handleCheckInventory}
                className="gap-2"
                disabled={!allChecksPassed}
              >
                Check Inventory
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
