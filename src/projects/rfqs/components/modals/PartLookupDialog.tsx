import { useState } from "react";
import { Dialog,DialogContent,DialogDescription,DialogHeader,DialogTitle} from "../ui/dialog";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Search, Package, MapPin, CheckCircle2, AlertCircle } from "lucide-react";
import { useInventoryStore, type InventoryItem} from "../../stores/dataStore";
import { toast } from "sonner";

interface PartLookupDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "in-stock":
      return "bg-success/10 text-success border-success/20";
    case "low-stock":
      return "bg-warning/10 text-warning border-warning/20";
    case "critical":
      return "bg-destructive/10 text-destructive border-destructive/20";
    case "out-of-stock":
      return "bg-muted text-muted-foreground border-border";
    default:
      return "bg-muted text-muted-foreground border-border";
  }
};

export function PartLookupDialog({ open, onOpenChange }: PartLookupDialogProps) {
  const { inventory } = useInventoryStore();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredParts = inventory.filter((item) =>
    searchQuery.trim() === "" ? true :
    item.partNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (item: InventoryItem) => {
    toast.success(`Selected ${item.partNumber} - ${item.quantity} units in stock`);
    navigator.clipboard.writeText(item.partNumber);
    toast.info("Part number copied to clipboard");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-primary" />
            Part Lookup
          </DialogTitle>
          <DialogDescription>
            Search inventory by part number, description, or category.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 flex-1 overflow-hidden flex flex-col">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search parts (e.g., 5951680-3, Bearing, Landing Gear)..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
          </div>

          {/* Results */}
          <div className="flex-1 overflow-auto space-y-2 min-h-0">
            {filteredParts.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Package className="h-10 w-10 mx-auto mb-2 opacity-50" />
                <p>No parts found matching "{searchQuery}"</p>
              </div>
            ) : (
              filteredParts.map((item) => (
                <div
                  key={item.partNumber}
                  className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group"
                  onClick={() => handleSelect(item)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono font-medium text-foreground">
                          {item.partNumber}
                        </span>
                        <Badge variant="outline" className={getStatusColor(item.status)}>
                          {item.status === "in-stock" && <CheckCircle2 className="h-3 w-3 mr-1" />}
                          {item.status === "critical" && <AlertCircle className="h-3 w-3 mr-1" />}
                          {item.status.replace("-", " ")}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {item.description}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Package className="h-3 w-3" />
                          {item.quantity} units
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {item.location}
                        </span>
                        <span>{item.condition}</span>
                        <span className="text-foreground font-medium">
                          ${item.unitPrice.toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      Select
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Stats */}
          <div className="pt-2 border-t border-border text-xs text-muted-foreground">
            Showing {filteredParts.length} of {inventory.length} parts
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
