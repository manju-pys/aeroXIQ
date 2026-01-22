import { cn } from "../../lib/utils";
import { Package, AlertTriangle, TrendingUp, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";

interface InventoryItem {
  partNumber: string;
  description: string;
  quantity: number;
  status: "in-stock" | "low-stock" | "critical";
  location: string;
  value: string;
}

const inventoryItems: InventoryItem[] = [
  {
    partNumber: "MS21042-3",
    description: "Bolt, Hex Head - Titanium",
    quantity: 1250,
    status: "in-stock",
    location: "Warehouse A",
    value: "$12,500"
  },
  {
    partNumber: "AN960-516",
    description: "Washer, Flat - Stainless Steel",
    quantity: 45,
    status: "low-stock",
    location: "Warehouse B",
    value: "$890"
  },
  {
    partNumber: "5951680-3",
    description: "Bearing Assembly",
    quantity: 8,
    status: "critical",
    location: "Warehouse A",
    value: "$24,000"
  },
  {
    partNumber: "NAS1352N3-8",
    description: "Screw, Pan Head",
    quantity: 3200,
    status: "in-stock",
    location: "Warehouse C",
    value: "$6,400"
  },
];

const statusConfig = {
  "in-stock": {
    label: "In Stock",
    className: "text-success bg-success/10",
    dot: "bg-success",
  },
  "low-stock": {
    label: "Low Stock",
    className: "text-warning bg-warning/10",
    dot: "bg-warning",
  },
  "critical": {
    label: "Critical",
    className: "text-destructive bg-destructive/10",
    dot: "bg-destructive animate-pulse",
  },
};

export function InventoryOverview() {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Package className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Inventory Status</h2>
            <p className="text-sm text-muted-foreground">Quick overview of stock levels</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="gap-1">
          View All <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="divide-y divide-border">
        {inventoryItems.map((item) => (
          <div 
            key={item.partNumber} 
            className="flex items-center justify-between px-6 py-4 transition-colors hover:bg-muted/20"
          >
            <div className="flex items-center gap-4">
              <div className={cn(
                "flex h-2 w-2 rounded-full",
                statusConfig[item.status].dot
              )} />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-semibold text-primary">{item.partNumber}</span>
                  {item.status === "critical" && (
                    <AlertTriangle className="h-4 w-4 text-destructive" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-sm font-semibold text-foreground">{item.quantity.toLocaleString()} units</p>
                <p className="text-xs text-muted-foreground">{item.location}</p>
              </div>
              <div className={cn(
                "rounded-lg px-2.5 py-1 text-xs font-medium",
                statusConfig[item.status].className
              )}>
                {statusConfig[item.status].label}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Footer */}
      <div className="flex items-center justify-between border-t border-border bg-muted/30 px-6 py-3">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-success" />
            <span className="text-sm text-muted-foreground">Total Value:</span>
            <span className="text-sm font-semibold text-foreground">$1.2M</span>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span>2 items need attention</span>
        </div>
      </div>
    </div>
  );
}
