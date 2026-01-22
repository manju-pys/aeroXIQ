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
import { Separator } from "../ui/separator";
import {
  FileText,
  Send,
  DollarSign,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Printer,
  Download,
} from "lucide-react";
import { toast } from "sonner";
import { useInvoiceStore, type Invoice } from "../../stores/dataStore";

interface InvoiceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  orderId: string;
  customer: string;
  totalAmount: number;
  invoice?: Invoice;
}

export function InvoiceDialog({
  open,
  onOpenChange,
  orderId,
  customer,
  totalAmount,
  invoice,
}: InvoiceDialogProps) {
  const { addInvoice, sendInvoice, markPaid } = useInvoiceStore();
  
  const [dueDate, setDueDate] = useState("");
  const [taxRate, setTaxRate] = useState("0");

  const handleCreateInvoice = () => {
    if (!dueDate) {
      toast.error("Please enter a due date");
      return;
    }
    const tax = (parseFloat(taxRate) / 100) * totalAmount;
    addInvoice({
      orderId,
      customer,
      totalAmount: totalAmount + tax,
      taxAmount: tax,
      dueDate,
    });
    toast.success("Invoice created");
  };

  const handleSendInvoice = () => {
    if (!invoice) return;
    sendInvoice(invoice.id);
    toast.success(`Invoice sent to ${customer}`);
  };

  const handleMarkPaid = () => {
    if (!invoice) return;
    markPaid(invoice.id);
    toast.success("Invoice marked as paid");
  };

  const getStatusBadge = (status: Invoice['status']) => {
    switch (status) {
      case "Draft":
        return <Badge className="bg-muted text-muted-foreground">Draft</Badge>;
      case "Sent":
        return <Badge className="bg-primary/10 text-primary border-primary/20">Sent</Badge>;
      case "Paid":
        return <Badge className="bg-success/10 text-success border-success/20">Paid</Badge>;
      case "Overdue":
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20">Overdue</Badge>;
      case "Cancelled":
        return <Badge className="bg-muted text-muted-foreground">Cancelled</Badge>;
      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            {invoice ? `Invoice ${invoice.id}` : "Generate Invoice"}
          </DialogTitle>
          <DialogDescription>
            {invoice ? "View and manage invoice" : `Create invoice for order ${orderId}`}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {!invoice ? (
            // Create invoice form
            <div className="space-y-4">
              <div className="rounded-lg border border-border p-4">
                <h4 className="font-medium text-foreground mb-3">Order Details</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Order ID:</span>
                    <span className="font-mono text-foreground">{orderId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Customer:</span>
                    <span className="text-foreground">{customer}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal:</span>
                    <span className="font-medium text-foreground">${totalAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Due Date</Label>
                  <Input
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    placeholder="e.g., Feb 20, 2026"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Tax Rate (%)</Label>
                  <Input
                    type="number"
                    value={taxRate}
                    onChange={(e) => setTaxRate(e.target.value)}
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="rounded-lg bg-muted/50 p-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total Amount:</span>
                  <span className="text-primary">
                    ${(totalAmount + (parseFloat(taxRate) / 100) * totalAmount).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            // View existing invoice
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status</span>
                {getStatusBadge(invoice.status)}
              </div>

              <div className="rounded-lg border border-border p-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Invoice ID:</span>
                  <span className="font-mono text-foreground">{invoice.id}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Order ID:</span>
                  <span className="font-mono text-foreground">{invoice.orderId}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Customer:</span>
                  <span className="text-foreground">{invoice.customer}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Created:</span>
                  <span className="text-foreground">{invoice.createdAt}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Due Date:</span>
                  <span className="text-foreground">{invoice.dueDate}</span>
                </div>
                {invoice.paidAt && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Paid:</span>
                    <span className="text-success">{invoice.paidAt}</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal:</span>
                  <span className="text-foreground">${(invoice.totalAmount - invoice.taxAmount).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax:</span>
                  <span className="text-foreground">${invoice.taxAmount.toLocaleString()}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold">
                  <span>Total:</span>
                  <span className="text-primary">${invoice.totalAmount.toLocaleString()}</span>
                </div>
              </div>

              {/* Action buttons based on status */}
              <div className="flex gap-2">
                {invoice.status === "Draft" && (
                  <Button onClick={handleSendInvoice} className="gap-2 flex-1">
                    <Send className="h-4 w-4" />
                    Send Invoice
                  </Button>
                )}
                {invoice.status === "Sent" && (
                  <Button onClick={handleMarkPaid} className="gap-2 flex-1" variant="default">
                    <CheckCircle2 className="h-4 w-4" />
                    Mark as Paid
                  </Button>
                )}
                <Button variant="outline" className="gap-2">
                  <Printer className="h-4 w-4" />
                  Print
                </Button>
                <Button variant="outline" className="gap-2">
                  <Download className="h-4 w-4" />
                  Download
                </Button>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          {!invoice && (
            <Button onClick={handleCreateInvoice} className="gap-2">
              <FileText className="h-4 w-4" />
              Create Invoice
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
