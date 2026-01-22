import { cn } from "../../lib/utils";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { 
  MoreHorizontal, 
  Eye, 
  MessageSquare, 
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2
} from "lucide-react";

interface RFQ {
  id: string;
  customer: string;
  partNumber: string;
  description: string;
  quantity: number;
  status: "pending" | "processing" | "quoted" | "won" | "lost";
  priority: "high" | "medium" | "low";
  receivedAt: string;
  dueDate: string;
}

const mockRFQs: RFQ[] = [
  {
    id: "RFQ-2024-001",
    customer: "Delta Airlines",
    partNumber: "5951680-3",
    description: "Bearing Assembly - Main Landing Gear",
    quantity: 4,
    status: "pending",
    priority: "high",
    receivedAt: "2 hours ago",
    dueDate: "Jan 20, 2026",
  },
  {
    id: "RFQ-2024-002",
    customer: "United Aviation",
    partNumber: "MS21042-3",
    description: "Bolt, Hex Head - Titanium",
    quantity: 250,
    status: "processing",
    priority: "medium",
    receivedAt: "5 hours ago",
    dueDate: "Jan 22, 2026",
  },
  {
    id: "RFQ-2024-003",
    customer: "Southwest Maintenance",
    partNumber: "AN960-516",
    description: "Washer, Flat - Stainless Steel",
    quantity: 1000,
    status: "quoted",
    priority: "low",
    receivedAt: "1 day ago",
    dueDate: "Jan 25, 2026",
  },
  {
    id: "RFQ-2024-004",
    customer: "FedEx Express",
    partNumber: "NAS1352N3-8",
    description: "Screw, Pan Head - Cadmium Plated",
    quantity: 500,
    status: "won",
    priority: "medium",
    receivedAt: "2 days ago",
    dueDate: "Jan 18, 2026",
  },
  {
    id: "RFQ-2024-005",
    customer: "American Airlines",
    partNumber: "69-37523-1",
    description: "Actuator - Flap Control",
    quantity: 2,
    status: "pending",
    priority: "high",
    receivedAt: "30 min ago",
    dueDate: "Jan 21, 2026",
  },
];

const statusConfig = {
  pending: { 
    label: "Pending", 
    icon: Clock, 
    className: "bg-warning/10 text-warning border-warning/20" 
  },
  processing: { 
    label: "Processing", 
    icon: Loader2, 
    className: "bg-primary/10 text-primary border-primary/20" 
  },
  quoted: { 
    label: "Quoted", 
    icon: MessageSquare, 
    className: "bg-muted text-muted-foreground border-border" 
  },
  won: { 
    label: "Won", 
    icon: CheckCircle2, 
    className: "bg-success/10 text-success border-success/20" 
  },
  lost: { 
    label: "Lost", 
    icon: AlertCircle, 
    className: "bg-destructive/10 text-destructive border-destructive/20" 
  },
};

const priorityConfig = {
  high: "bg-destructive/10 text-destructive",
  medium: "bg-warning/10 text-warning",
  low: "bg-muted text-muted-foreground",
};

export function RFQTable() {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-6 py-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Recent RFQs</h2>
          <p className="text-sm text-muted-foreground">Manage incoming quote requests</p>
        </div>
        <Button variant="outline" size="sm">
          View All
        </Button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">RFQ ID</th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Customer</th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Part</th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Qty</th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Priority</th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Due</th>
              <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {mockRFQs.map((rfq, index) => {
              const StatusIcon = statusConfig[rfq.status].icon;
              return (
                <tr 
                  key={rfq.id} 
                  className="group transition-colors hover:bg-muted/20"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className="font-mono text-sm font-medium text-foreground">{rfq.id}</span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className="text-sm font-medium text-foreground">{rfq.customer}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <span className="font-mono text-sm font-medium text-primary">{rfq.partNumber}</span>
                      <p className="mt-0.5 text-xs text-muted-foreground">{rfq.description}</p>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className="text-sm text-foreground">{rfq.quantity.toLocaleString()}</span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <Badge variant="outline" className={cn("text-xs capitalize", priorityConfig[rfq.priority])}>
                      {rfq.priority}
                    </Badge>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <Badge variant="outline" className={cn("gap-1 text-xs", statusConfig[rfq.status].className)}>
                      <StatusIcon className={cn("h-3 w-3", rfq.status === "processing" && "animate-spin")} />
                      {statusConfig[rfq.status].label}
                    </Badge>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className="text-sm text-muted-foreground">{rfq.dueDate}</span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
