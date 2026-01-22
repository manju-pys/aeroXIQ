import { useState } from "react";
import { Button } from "../ui/button";
import { 
  Plus, 
  Upload, 
  Mail, 
  FileSearch,
  Sparkles,
  Zap
} from "lucide-react";
import { EntityDialog } from "../modals/EntityDialog";
import { BulkUploadDialog } from "../modals/BulkUploadDialog";
import { EmailParserDialog } from "../modals/EmailParserDialog";
import { PartLookupDialog } from "../modals/PartLookupDialog";
import { useRFQStore } from "../../stores/dataStore";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

interface QuickAction {
  label: string;
  description: string;
  icon: React.ElementType;
  variant: "primary" | "secondary";
  action: () => void;
}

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
    ],
    defaultValue: "Portal",
  },
  { name: "dueDate", label: "Due Date", type: "text" as const, required: true },
];

export function QuickActions() {
  const navigate = useNavigate();
  const { addRFQ } = useRFQStore();
  
  const [newRFQDialogOpen, setNewRFQDialogOpen] = useState(false);
  const [bulkUploadDialogOpen, setBulkUploadDialogOpen] = useState(false);
  const [emailParserDialogOpen, setEmailParserDialogOpen] = useState(false);
  const [partLookupDialogOpen, setPartLookupDialogOpen] = useState(false);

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

  const handleBulkUpload = (items: any[]) => {
    items.forEach((item) => {
      const parts = item.parts.split(",").map((p: string) => p.trim());
      addRFQ({
        customer: item.customer,
        parts,
        quantity: Number(item.quantity),
        priority: item.priority,
        status: "Pending",
        source: "Bulk Upload",
        dueDate: item.dueDate,
      });
    });
  };

  const handleEmailParsed = (data: any) => {
    const parts = data.parts.split(",").map((p: string) => p.trim());
    addRFQ({
      customer: data.customer,
      parts,
      quantity: Number(data.quantity),
      priority: data.priority,
      status: "Pending",
      source: "AI Parsed",
      dueDate: data.dueDate,
    });
  };

  const actions: QuickAction[] = [
    {
      label: "New RFQ",
      description: "Create manually",
      icon: Plus,
      variant: "primary",
      action: () => setNewRFQDialogOpen(true),
    },
    {
      label: "Bulk Upload",
      description: "Import CSV/Excel",
      icon: Upload,
      variant: "secondary",
      action: () => setBulkUploadDialogOpen(true),
    },
    {
      label: "Parse Email",
      description: "AI extraction",
      icon: Mail,
      variant: "secondary",
      action: () => setEmailParserDialogOpen(true),
    },
    {
      label: "Part Lookup",
      description: "Search inventory",
      icon: FileSearch,
      variant: "secondary",
      action: () => setPartLookupDialogOpen(true),
    },
  ];

  const handleReviewAISuggestions = () => {
    navigate("/ai-assistant");
    toast.info("Navigating to AI Assistant...");
  };

  return (
    <>
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="mb-4 flex items-center gap-2">
          <Zap className="h-5 w-5 text-accent" />
          <h2 className="text-lg font-semibold text-foreground">Quick Actions</h2>
        </div>
        
        <div className="grid gap-3">
          {actions.map((action) => (
            <Button
              key={action.label}
              variant={action.variant === "primary" ? "default" : "outline"}
              className={`h-auto justify-start gap-3 px-4 py-3 ${
                action.variant === "primary" 
                  ? "glow-primary" 
                  : ""
              }`}
              onClick={action.action}
            >
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                action.variant === "primary" 
                  ? "bg-primary-foreground/10" 
                  : "bg-muted"
              }`}>
                <action.icon className="h-4 w-4 text-white" />
              </div>
              <div className="text-left">
                <p className="font-medium">{action.label}</p>
                <p className={`text-xs ${
                  action.variant === "primary" 
                    ? "text-primary-foreground/70" 
                    : "text-muted-foreground"
                }`}>
                  {action.description}
                </p>
              </div>
            </Button>
          ))}
        </div>

        {/* AI Suggestion */}
        <div className="mt-4 rounded-lg border border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5 p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">AI Suggestion</p>
              <p className="mt-1 text-xs text-muted-foreground">
                4 RFQs can be auto-quoted from existing inventory. Review and approve?
              </p>
              <Button 
                size="sm" 
                variant="ghost" 
                className="mt-2 h-7 gap-1 text-primary hover:text-primary"
                onClick={handleReviewAISuggestions}
              >
                Review <span className="text-xs opacity-70">→</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Dialogs */}
      <EntityDialog
        open={newRFQDialogOpen}
        onOpenChange={setNewRFQDialogOpen}
        title="Create New RFQ"
        description="Enter the details for the new quote request."
        fields={rfqFields}
        onSubmit={handleAddRFQ}
        submitLabel="Create RFQ"
        mode="add"
      />

      <BulkUploadDialog
        open={bulkUploadDialogOpen}
        onOpenChange={setBulkUploadDialogOpen}
        onUpload={handleBulkUpload}
        entityType="rfq"
      />

      <EmailParserDialog
        open={emailParserDialogOpen}
        onOpenChange={setEmailParserDialogOpen}
        onParsed={handleEmailParsed}
      />

      <PartLookupDialog
        open={partLookupDialogOpen}
        onOpenChange={setPartLookupDialogOpen}
      />
    </>
  );
}
