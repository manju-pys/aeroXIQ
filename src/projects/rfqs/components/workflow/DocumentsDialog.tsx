import { useState } from "react";
import { Dialog,DialogContent,DialogDescription,DialogFooter,DialogHeader,DialogTitle} from "../ui/dialog";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Checkbox } from "../ui/checkbox";
import { Progress } from "../ui/progress";
import {
  FileText,
  Upload,
  CheckCircle2,
  AlertTriangle,
  File,
  Trash2,
  Download,
  Send,
} from "lucide-react";
import { toast } from "sonner";

interface DocumentsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  entityId: string;
  entityType: "order" | "purchase_order";
  certifications: string[];
  docsComplete: boolean;
  onAttachCertification: (certification: string) => void;
  onRequestDocs?: () => void;
}

const requiredCertifications = [
  { id: "COC", name: "Certificate of Conformance (COC)", required: true },
  { id: "8130-3", name: "FAA Form 8130-3", required: true },
  { id: "Material Cert", name: "Material Certification", required: false },
  { id: "Test Report", name: "Test Report", required: false },
  { id: "Trace Doc", name: "Traceability Document", required: false },
];

export function DocumentsDialog({
  open,
  onOpenChange,
  entityId,
  entityType,
  certifications,
  docsComplete,
  onAttachCertification,
  onRequestDocs,
}: DocumentsDialogProps) {
  const [uploading, setUploading] = useState(false);

  const handleUpload = (certId: string) => {
    setUploading(true);
    // Simulate upload
    setTimeout(() => {
      onAttachCertification(certId);
      setUploading(false);
      toast.success(`${certId} uploaded successfully`);
    }, 1000);
  };

  const handleRequestDocs = () => {
    if (onRequestDocs) {
      onRequestDocs();
      toast.info("Document request sent to vendor");
    }
  };

  const progress = (certifications.length / requiredCertifications.filter(c => c.required).length) * 100;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Documents & Certifications
          </DialogTitle>
          <DialogDescription>
            Manage certifications for {entityType === "order" ? "Order" : "Purchase Order"} {entityId}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Progress Banner */}
          <div className={`rounded-lg p-4 ${
            docsComplete 
              ? "bg-success/10 border border-success/20" 
              : "bg-warning/10 border border-warning/20"
          }`}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                {docsComplete ? (
                  <CheckCircle2 className="h-5 w-5 text-success" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-warning" />
                )}
                <span className="font-medium">
                  {docsComplete ? "Documentation Complete" : "Documentation Incomplete"}
                </span>
              </div>
              <Badge variant={docsComplete ? "default" : "secondary"}>
                {certifications.length} / {requiredCertifications.filter(c => c.required).length} Required
              </Badge>
            </div>
            <Progress value={Math.min(progress, 100)} className="h-2" />
          </div>

          {/* Certifications List */}
          <div className="space-y-2">
            {requiredCertifications.map((cert) => {
              const isAttached = certifications.includes(cert.id);
              return (
                <div
                  key={cert.id}
                  className={`rounded-lg border p-3 flex items-center justify-between ${
                    isAttached ? "border-success/20 bg-success/5" : "border-border"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      isAttached ? "bg-success/10" : "bg-muted"
                    }`}>
                      {isAttached ? (
                        <CheckCircle2 className="h-4 w-4 text-success" />
                      ) : (
                        <File className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{cert.name}</p>
                      <div className="flex items-center gap-2">
                        {cert.required && (
                          <Badge variant="outline" className="text-xs">Required</Badge>
                        )}
                        {isAttached && (
                          <span className="text-xs text-success">Uploaded</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {isAttached ? (
                      <>
                        <Button size="sm" variant="ghost">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleUpload(cert.id)}
                        disabled={uploading}
                        className="gap-2"
                      >
                        <Upload className="h-4 w-4" />
                        Upload
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Request Docs Button (for incomplete docs) */}
          {!docsComplete && entityType === "purchase_order" && (
            <Button
              onClick={handleRequestDocs}
              variant="secondary"
              className="w-full gap-2"
            >
              <Send className="h-4 w-4" />
              Request Documents from Vendor
            </Button>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          {docsComplete && (
            <Button className="gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Confirm Order
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
