import { useState, useRef } from "react";
import { Dialog,DialogContent,DialogDescription,DialogHeader,DialogTitle,DialogFooter } from "../ui/dialog";
import { Button } from "../ui/button";
import { Upload, FileSpreadsheet, X, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

interface BulkUploadDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpload: (items: any[]) => void;
  entityType: "rfq" | "inventory";
}

// Sample data to simulate CSV/Excel parsing
const sampleRFQData = [
  { customer: "JetBlue Airways", parts: "5951680-3, MS21042-3", quantity: 50, priority: "High", source: "Bulk Upload", dueDate: "Jan 28, 2026" },
  { customer: "Alaska Airlines", parts: "AN960-516", quantity: 200, priority: "Medium", source: "Bulk Upload", dueDate: "Jan 30, 2026" },
  { customer: "Spirit Airlines", parts: "NAS1352N3-8, 69-37523-1", quantity: 15, priority: "Low", source: "Bulk Upload", dueDate: "Feb 1, 2026" },
];

const sampleInventoryData = [
  { partNumber: "MS28775-024", description: "O-Ring Seal - Silicone", category: "Seals", condition: "New", quantity: 500, minStock: 100, location: "WH-D-02", unitPrice: 4.50 },
  { partNumber: "AN3-5A", description: "Bolt, Hex - Steel", category: "Hardware", condition: "New", quantity: 1200, minStock: 300, location: "WH-B-07", unitPrice: 2.25 },
];

export function BulkUploadDialog({ open, onOpenChange, onUpload, entityType }: BulkUploadDialogProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [previewData, setPreviewData] = useState<any[] | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      // Simulate file parsing - in reality, you'd parse CSV/Excel here
      setTimeout(() => {
        setPreviewData(entityType === "rfq" ? sampleRFQData : sampleInventoryData);
      }, 500);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      setFile(droppedFile);
      setTimeout(() => {
        setPreviewData(entityType === "rfq" ? sampleRFQData : sampleInventoryData);
      }, 500);
    }
  };

  const handleUpload = async () => {
    if (!previewData) return;
    
    setIsProcessing(true);
    
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    onUpload(previewData);
    toast.success(`Successfully imported ${previewData.length} ${entityType === "rfq" ? "RFQs" : "inventory items"}`);
    
    setIsProcessing(false);
    setFile(null);
    setPreviewData(null);
    onOpenChange(false);
  };

  const handleClose = () => {
    setFile(null);
    setPreviewData(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Bulk Upload {entityType === "rfq" ? "RFQs" : "Inventory"}</DialogTitle>
          <DialogDescription>
            Upload a CSV or Excel file to import multiple {entityType === "rfq" ? "quote requests" : "inventory items"} at once.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Drop Zone */}
          {!file && (
            <div
              className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
              <p className="text-sm text-foreground mb-1">
                Drag and drop your file here, or click to browse
              </p>
              <p className="text-xs text-muted-foreground">
                Supports CSV, XLS, XLSX (max 5MB)
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,.xls,.xlsx"
                className="hidden"
                onChange={handleFileSelect}
              />
            </div>
          )}

          {/* File Selected */}
          {file && (
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <FileSpreadsheet className="h-8 w-8 text-primary" />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{file.name}</p>
                <p className="text-xs text-muted-foreground">
                  {(file.size / 1024).toFixed(1)} KB
                </p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => { setFile(null); setPreviewData(null); }}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          )}

          {/* Preview Data */}
          {previewData && (
            <div className="border border-border rounded-lg overflow-hidden">
              <div className="bg-muted/50 px-4 py-2 border-b border-border flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">
                  Preview ({previewData.length} records found)
                </span>
                <CheckCircle2 className="h-4 w-4 text-success" />
              </div>
              <div className="max-h-48 overflow-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted/30 sticky top-0">
                    <tr>
                      {Object.keys(previewData[0]).slice(0, 4).map((key) => (
                        <th key={key} className="px-3 py-2 text-left text-muted-foreground font-medium">
                          {key.charAt(0).toUpperCase() + key.slice(1)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {previewData.map((row, index) => (
                      <tr key={index} className="border-t border-border">
                        {Object.values(row).slice(0, 4).map((value: any, i) => (
                          <td key={i} className="px-3 py-2 text-foreground">
                            {String(value).length > 20 ? String(value).slice(0, 20) + "..." : String(value)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button 
            onClick={handleUpload} 
            disabled={!previewData || isProcessing}
            className="gap-2"
          >
            {isProcessing ? (
              <>Processing...</>
            ) : (
              <>
                <Upload className="h-4 w-4" />
                Import {previewData?.length || 0} Records
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
