import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { 
  Search, 
  Plus,
  Command
} from "lucide-react";
import { NotificationPanel } from "../modals/NotificationPanel";
import { EntityDialog } from "../modals/EntityDialog";
import { useRFQStore } from "../../stores/dataStore";
import { toast } from "sonner";

const rfqFields = [
  { name: "customer", label: "Customer", type: "text" as const, required: true },
  { name: "parts", label: "Part Number(s)", type: "text" as const, required: true },
  { name: "quantity", label: "Quantity", type: "number" as const, required: true },
  {
    name: "priority",
    label: "Priority",
    type: "select" as const,
    options: [
      { value: "High", label: "High" },
      { value: "Medium", label: "Medium" },
      { value: "Low", label: "Low" },
    ],
    required: true,
  },
  {
    name: "source",
    label: "Source",
    type: "select" as const,
    options: [
      { value: "Email", label: "Email" },
      { value: "Portal", label: "Portal" },
      { value: "Bulk Upload", label: "Bulk Upload" },
    ],
    defaultValue: "Portal",
  },
  { name: "dueDate", label: "Due Date", type: "text" as const, required: true },
];

export function Header() {
  const { addRFQ } = useRFQStore();
  const [addDialogOpen, setAddDialogOpen] = useState(false);

  const handleAddRFQ = (data: Record<string, any>) => {
    const parts = data.parts.split(",").map((p: string) => p.trim());
    addRFQ({
      customer: data.customer,
      parts,
      quantity: Number(data.quantity),
      priority: data.priority,
      status: "Pending",
      source: data.source || "Portal",
      dueDate: data.dueDate,
    });
    toast.success("RFQ created successfully");
  };

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/80 px-6 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input 
              placeholder="Search parts, RFQs, vendors..."
              className="w-80 border-border bg-muted/50 pl-9 pr-12 focus-visible:bg-background"
            />
            <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded border border-border bg-background px-1.5 py-0.5">
              <Command className="h-3 w-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">K</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-2"
            onClick={() => setAddDialogOpen(true)}
          >
            <Plus className="h-4 w-4" />
            New RFQ
          </Button>
          
          <NotificationPanel />
        </div>
      </header>

      <EntityDialog
        open={addDialogOpen}
        onOpenChange={setAddDialogOpen}
        title="Create New RFQ"
        description="Enter the details for the new quote request."
        fields={rfqFields}
        onSubmit={handleAddRFQ}
        submitLabel="Create RFQ"
        mode="add"
      />
    </>
  );
}
