import { useState } from "react";
import { AppLayout } from "../components/layout/AppLayout";
import { mockAOGRequests,mockPartsInventory } from "../data/mockData";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardContent,CardHeader,CardTitle,CardDescription} from "../components/ui/card";
import { Label } from "../components/ui/label";
import { Select,SelectContent,SelectItem,SelectTrigger,SelectValue } from "../components/ui/select";
import { Table,TableBody, TableCell,TableHead,TableHeader,TableRow} from "../components/ui/table";
import { Textarea } from "../components/ui/textarea";
import {
  FileText,
  Plus,
  Trash2,
  Send,
  Plane,
  Clock,
  DollarSign,
  Truck,
  Save,
} from "lucide-react";
import { StatusBadge } from "../components/aog/StatusBadge";
import { cn } from "../lib/utils";
import { toast } from "sonner";

interface QuoteLineItem {
  id: string;
  partNumber: string;
  description: string;
  quantity: number;
  unitPrice: number;
  leadTime: string;
}

export default function QuoteSubmission() {
  const [selectedAOG, setSelectedAOG] = useState<string>("");
  const [lineItems, setLineItems] = useState<QuoteLineItem[]>([]);
  const [shippingMethod, setShippingMethod] = useState<string>("");
  const [notes, setNotes] = useState("");

  const pendingRequests = mockAOGRequests.filter((r) => r.status === "pending");
  const selectedRequest = mockAOGRequests.find((r) => r.id === selectedAOG);

  const shippingOptions = [
    { id: "aog-priority", label: "AOG Priority (4-6 hrs)", cost: 2500 },
    { id: "express", label: "Express (12-18 hrs)", cost: 1200 },
    { id: "next-day", label: "Next Day (24 hrs)", cost: 600 },
    { id: "standard", label: "Standard (48-72 hrs)", cost: 250 },
  ];

  const selectedShipping = shippingOptions.find((s) => s.id === shippingMethod);

  const addLineItem = () => {
    const newItem: QuoteLineItem = {
      id: `item-${Date.now()}`,
      partNumber: "",
      description: "",
      quantity: 1,
      unitPrice: 0,
      leadTime: "",
    };
    setLineItems([...lineItems, newItem]);
  };

  const removeLineItem = (id: string) => {
    setLineItems(lineItems.filter((item) => item.id !== id));
  };

  const updateLineItem = (id: string, field: keyof QuoteLineItem, value: any) => {
    setLineItems(
      lineItems.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const selectPartForItem = (itemId: string, partNumber: string) => {
    const part = mockPartsInventory.find((p) => p.partNumber === partNumber);
    if (part) {
      const bestLocation = part.locations.find((l) => l.stock > 0) || part.locations[0];
      updateLineItem(itemId, "partNumber", part.partNumber);
      updateLineItem(itemId, "description", part.description);
      updateLineItem(itemId, "unitPrice", part.unitPrice);
      updateLineItem(itemId, "leadTime", bestLocation.leadTime);
    }
  };

  const subtotal = lineItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const shippingCost = selectedShipping?.cost || 0;
  const total = subtotal + shippingCost;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleSubmit = () => {
    toast.success("Quote submitted successfully!", {
      description: `Quote for ${selectedAOG} sent to operator.`,
    });
    // Reset form
    setLineItems([]);
    setSelectedAOG("");
    setShippingMethod("");
    setNotes("");
  };

  const handleSaveDraft = () => {
    toast.info("Draft saved", {
      description: "Your quote has been saved as a draft.",
    });
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Quote Submission</h1>
            <p className="text-muted-foreground">
              Create and submit quotes for AOG requests
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* AOG Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plane className="h-5 w-5" />
                  Select AOG Request
                </CardTitle>
                <CardDescription>Choose the AOG request you're quoting for</CardDescription>
              </CardHeader>
              <CardContent>
                <Select value={selectedAOG} onValueChange={setSelectedAOG}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select an AOG request..." />
                  </SelectTrigger>
                  <SelectContent>
                    {pendingRequests.map((request) => (
                      <SelectItem key={request.id} value={request.id}>
                        <div className="flex items-center gap-3">
                          <StatusBadge priority={request.priority} size="sm" />
                          <span className="font-mono">{request.id}</span>
                          <span className="text-muted-foreground">•</span>
                          <span>{request.tailNumber}</span>
                          <span className="text-muted-foreground">•</span>
                          <span className="text-muted-foreground">{request.operator}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {selectedRequest && (
                  <div className="mt-4 p-4 bg-secondary/50 rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Aircraft</span>
                      <span className="font-medium">
                        {selectedRequest.tailNumber} ({selectedRequest.aircraftType})
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Location</span>
                      <span className="font-medium">
                        {selectedRequest.location} - {selectedRequest.locationName}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Required Part</span>
                      <span className="font-mono text-primary">{selectedRequest.partNumber}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Description</span>
                      <span className="font-medium">{selectedRequest.partDescription}</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Line Items */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Quote Line Items</CardTitle>
                    <CardDescription>Add parts and specify quantities</CardDescription>
                  </div>
                  <Button onClick={addLineItem} size="sm">
                    <Plus className="h-4 w-4 mr-1" />
                    Add Item
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {lineItems.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-lg">
                    <FileText className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>No items added yet</p>
                    <p className="text-sm">Click "Add Item" to start building your quote</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Part Number</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead className="w-20">Qty</TableHead>
                        <TableHead className="w-28">Unit Price</TableHead>
                        <TableHead className="w-24">Lead Time</TableHead>
                        <TableHead className="w-28">Subtotal</TableHead>
                        <TableHead className="w-12"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {lineItems.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell>
                            <Select
                              value={item.partNumber}
                              onValueChange={(value) => selectPartForItem(item.id, value)}
                            >
                              <SelectTrigger className="font-mono">
                                <SelectValue placeholder="Select part..." />
                              </SelectTrigger>
                              <SelectContent>
                                {mockPartsInventory.map((part) => (
                                  <SelectItem key={part.id} value={part.partNumber}>
                                    {part.partNumber}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm truncate max-w-xs block">
                              {item.description || "-"}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) =>
                                updateLineItem(item.id, "quantity", parseInt(e.target.value) || 1)
                              }
                              className="w-16"
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              value={item.unitPrice}
                              onChange={(e) =>
                                updateLineItem(item.id, "unitPrice", parseFloat(e.target.value) || 0)
                              }
                              className="w-24"
                            />
                          </TableCell>
                          <TableCell>
                            <span className="text-sm text-muted-foreground">
                              {item.leadTime || "-"}
                            </span>
                          </TableCell>
                          <TableCell>
                            <span className="font-semibold">
                              {formatCurrency(item.quantity * item.unitPrice)}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeLineItem(item.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>

            {/* Shipping & Notes */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  Shipping & Notes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Shipping Method</Label>
                  <Select value={shippingMethod} onValueChange={setShippingMethod}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select shipping method..." />
                    </SelectTrigger>
                    <SelectContent>
                      {shippingOptions.map((option) => (
                        <SelectItem key={option.id} value={option.id}>
                          <div className="flex items-center justify-between w-full">
                            <span>{option.label}</span>
                            <span className="text-muted-foreground ml-4">
                              {formatCurrency(option.cost)}
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Additional Notes</Label>
                  <Textarea
                    placeholder="Include any terms, conditions, or important notes..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quote Summary */}
          <div className="space-y-6">
            <Card className="sticky top-20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Quote Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal ({lineItems.length} items)</span>
                    <span className="font-medium">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-medium">
                      {shippingCost > 0 ? formatCurrency(shippingCost) : "-"}
                    </span>
                  </div>
                  <div className="h-px bg-border" />
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Total</span>
                    <span className="text-2xl font-bold text-primary">
                      {formatCurrency(total)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>Quote valid for 24 hours</span>
                </div>

                <div className="space-y-2 pt-4">
                  <Button
                    className="w-full bg-status-success hover:bg-status-success/90"
                    disabled={!selectedAOG || lineItems.length === 0 || !shippingMethod}
                    onClick={handleSubmit}
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Submit Quote
                  </Button>
                  <Button variant="outline" className="w-full" onClick={handleSaveDraft}>
                    <Save className="h-4 w-4 mr-2" />
                    Save Draft
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
