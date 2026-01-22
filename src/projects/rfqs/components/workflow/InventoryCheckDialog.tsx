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
import { Progress } from "../ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Package,
  Search,
  Lock,
} from "lucide-react";
import { useInventoryStore, type InventoryCheckResult} from "../../stores/dataStore";
import { toast } from "sonner";

interface InventoryCheckDialogProps { 
  open: boolean;
  onOpenChange: (open: boolean) => void;
  rfqId: string;
  parts: string[];
  quantity: number;
  onComplete: (result: InventoryCheckResult) => void;
}

export function InventoryCheckDialog({
  open,
  onOpenChange,
  rfqId,
  parts,
  quantity,
  onComplete,
}: InventoryCheckDialogProps) {
  const { inventory, checkAvailability, reserveStock } = useInventoryStore();
  const [checking, setChecking] = useState(false);
  const [checkResult, setCheckResult] = useState<{
    partNumber: string;
    availableQty: number;
    requestedQty: number;
  }[] | null>(null);

  const handleCheckInventory = () => {
    setChecking(true);
    // Simulate async check
    setTimeout(() => {
      const quantities = parts.map(() => Math.ceil(quantity / parts.length));
      const results = checkAvailability(parts, quantities);
      setCheckResult(results);
      setChecking(false);
    }, 1000);
  };

  const getAvailabilityStatus = () => {
    if (!checkResult) return null;
    const allAvailable = checkResult.every(r => r.availableQty >= r.requestedQty);
    const partiallyAvailable = checkResult.some(r => r.availableQty > 0 && r.availableQty < r.requestedQty);
    const noneAvailable = checkResult.every(r => r.availableQty === 0);
    
    if (allAvailable) return "Available";
    if (noneAvailable) return "Not Available";
    return "Partially Available";
  };

  const handleReserveStock = () => {
    if (!checkResult) return;
    
    checkResult.forEach(r => {
      if (r.availableQty > 0) {
        const toReserve = Math.min(r.availableQty, r.requestedQty);
        reserveStock(r.partNumber, toReserve);
      }
    });

    const status = getAvailabilityStatus();
    const result: InventoryCheckResult = {
      status: status as "Available" | "Partially Available" | "Not Available",
      availableParts: checkResult,
      reservedStock: true,
    };

    onComplete(result);
    toast.success("Stock reserved successfully");
    onOpenChange(false);
  };

  const handleSearchExternal = () => {
    const status = getAvailabilityStatus();
    const result: InventoryCheckResult = {
      status: status as "Available" | "Partially Available" | "Not Available",
      availableParts: checkResult || [],
      reservedStock: false,
    };
    onComplete(result);
    toast.info("Proceeding to external inventory search...");
    onOpenChange(false);
  };

  const status = getAvailabilityStatus();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-primary" />
            Inventory Check - {rfqId}
          </DialogTitle>
          <DialogDescription>
            Check own inventory availability before searching external sources
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Parts to Check */}
          <div className="rounded-lg border border-border p-4">
            <h4 className="mb-2 text-sm font-medium text-foreground">Parts to Check</h4>
            <div className="flex flex-wrap gap-2">
              {parts.map((part) => (
                <Badge key={part} variant="outline" className="font-mono">
                  {part}
                </Badge>
              ))}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Requested quantity: <span className="font-medium">{quantity}</span> units
            </p>
          </div>

          {/* Check Button or Results */}
          {!checkResult ? (
            <Button 
              onClick={handleCheckInventory} 
              disabled={checking}
              className="w-full gap-2"
            >
              {checking ? (
                <>Checking Inventory...</>
              ) : (
                <>
                  <Search className="h-4 w-4" />
                  Check Own Inventory
                </>
              )}
            </Button>
          ) : (
            <>
              {/* Status Banner */}
              <div className={`rounded-lg p-4 ${
                status === "Available" 
                  ? "bg-success/10 border border-success/20" 
                  : status === "Partially Available"
                  ? "bg-warning/10 border border-warning/20"
                  : "bg-destructive/10 border border-destructive/20"
              }`}>
                <div className="flex items-center gap-2">
                  {status === "Available" && <CheckCircle2 className="h-5 w-5 text-success" />}
                  {status === "Partially Available" && <AlertTriangle className="h-5 w-5 text-warning" />}
                  {status === "Not Available" && <XCircle className="h-5 w-5 text-destructive" />}
                  <span className="font-medium">{status}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {status === "Available" && "All requested parts are available in stock."}
                  {status === "Partially Available" && "Some parts have limited or no stock availability."}
                  {status === "Not Available" && "None of the requested parts are available in stock."}
                </p>
              </div>

              {/* Detailed Results */}
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Part Number</TableHead>
                    <TableHead>Requested</TableHead>
                    <TableHead>Available</TableHead>
                    <TableHead>Coverage</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {checkResult.map((r) => {
                    const coverage = r.requestedQty > 0 
                      ? Math.min(100, (r.availableQty / r.requestedQty) * 100) 
                      : 0;
                    const item = inventory.find(i => i.partNumber === r.partNumber);
                    return (
                      <TableRow key={r.partNumber}>
                        <TableCell className="font-mono">{r.partNumber}</TableCell>
                        <TableCell>{r.requestedQty}</TableCell>
                        <TableCell>
                          <span className={coverage >= 100 ? "text-success" : coverage > 0 ? "text-warning" : "text-destructive"}>
                            {r.availableQty}
                          </span>
                          {item && (
                            <span className="text-muted-foreground text-xs ml-1">
                              ({item.reservedQuantity} reserved)
                            </span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={coverage} className="h-2 w-16" />
                            <span className="text-sm">{coverage.toFixed(0)}%</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </>
          )}
        </div>

        <DialogFooter className="flex gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          {checkResult && (
            <>
              {status !== "Not Available" && (
                <Button onClick={handleReserveStock} className="gap-2">
                  <Lock className="h-4 w-4" />
                  Reserve Stock
                </Button>
              )}
              {status !== "Available" && (
                <Button onClick={handleSearchExternal} variant="secondary" className="gap-2">
                  <Search className="h-4 w-4" />
                  Search External
                </Button>
              )}
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
