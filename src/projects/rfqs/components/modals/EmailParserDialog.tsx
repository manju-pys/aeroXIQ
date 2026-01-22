import { useState } from "react";
import { Dialog,DialogContent,DialogDescription,DialogHeader,DialogTitle,DialogFooter } from "../ui/dialog";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { Mail, Sparkles, CheckCircle2, AlertCircle } from "lucide-react";
import { toast } from "sonner";

interface EmailParserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onParsed: (data: any) => void;
}

interface ParsedData {
  customer: string;
  parts: string;
  quantity: number;
  priority: string;
  dueDate: string;
  confidence: number;
}

export function EmailParserDialog({ open, onOpenChange, onParsed }: EmailParserDialogProps) {
  const [emailContent, setEmailContent] = useState("");
  const [isParsing, setIsParsing] = useState(false);
  const [parsedData, setParsedData] = useState<ParsedData | null>(null);

  const sampleEmail = `From: procurement@delta.com
Subject: Urgent Parts Request - Landing Gear Components

Hi,

We urgently need the following parts for scheduled maintenance:

Part Number: 5951680-3
Quantity: 8 units
Required by: January 25, 2026

Please provide a quote at your earliest convenience.

Best regards,
Delta Airlines Procurement Team`;

  const handleParse = async () => {
    if (!emailContent.trim()) {
      toast.error("Please paste email content first");
      return;
    }

    setIsParsing(true);

    // Simulate AI parsing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Simulated AI extraction
    const extracted: ParsedData = {
      customer: "Delta Airlines",
      parts: "5951680-3",
      quantity: 8,
      priority: "High",
      dueDate: "Jan 25, 2026",
      confidence: 94,
    };

    setParsedData(extracted);
    setIsParsing(false);
  };

  const handleCreate = () => {
    if (!parsedData) return;

    onParsed({
      customer: parsedData.customer,
      parts: parsedData.parts,
      quantity: parsedData.quantity,
      priority: parsedData.priority,
      source: "AI Parsed",
      dueDate: parsedData.dueDate,
    });

    toast.success("RFQ created from email");
    handleClose();
  };

  const handleClose = () => {
    setEmailContent("");
    setParsedData(null);
    onOpenChange(false);
  };

  const handleUseSample = () => {
    setEmailContent(sampleEmail);
    setParsedData(null);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-primary" />
            AI Email Parser
          </DialogTitle>
          <DialogDescription>
            Paste an email and let AI extract RFQ details automatically.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Email Input */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-foreground">Email Content</label>
              <Button variant="ghost" size="sm" onClick={handleUseSample} className="text-xs">
                Use Sample Email
              </Button>
            </div>
            <Textarea
              placeholder="Paste email content here..."
              className="min-h-[200px] font-mono text-sm"
              value={emailContent}
              onChange={(e) => {
                setEmailContent(e.target.value);
                setParsedData(null);
              }}
            />
          </div>

          {/* Parse Button */}
          {!parsedData && (
            <Button 
              onClick={handleParse} 
              disabled={!emailContent.trim() || isParsing}
              className="w-full gap-2"
            >
              <Sparkles className="h-4 w-4" />
              {isParsing ? "Analyzing with AI..." : "Extract RFQ Details"}
            </Button>
          )}

          {/* Parsed Results */}
          {parsedData && (
            <div className="border border-primary/20 rounded-lg overflow-hidden bg-primary/5">
              <div className="bg-primary/10 px-4 py-2 border-b border-primary/20 flex items-center justify-between">
                <span className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  AI Extraction Results
                </span>
                <span className="text-xs flex items-center gap-1">
                  {parsedData.confidence >= 80 ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                  ) : (
                    <AlertCircle className="h-3.5 w-3.5 text-warning" />
                  )}
                  <span className={parsedData.confidence >= 80 ? "text-success" : "text-warning"}>
                    {parsedData.confidence}% confidence
                  </span>
                </span>
              </div>
              <div className="p-4 grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground">Customer</label>
                  <p className="text-sm font-medium text-foreground">{parsedData.customer}</p>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Part Number</label>
                  <p className="text-sm font-medium text-foreground font-mono">{parsedData.parts}</p>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Quantity</label>
                  <p className="text-sm font-medium text-foreground">{parsedData.quantity}</p>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Priority</label>
                  <p className="text-sm font-medium text-foreground">{parsedData.priority}</p>
                </div>
                <div className="col-span-2">
                  <label className="text-xs text-muted-foreground">Due Date</label>
                  <p className="text-sm font-medium text-foreground">{parsedData.dueDate}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          {parsedData && (
            <Button onClick={handleCreate} className="gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Create RFQ
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
