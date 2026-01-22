
import { Dialog,DialogContent,DialogDescription,DialogFooter,DialogHeader,DialogTitle} from "../ui/dialog";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select,SelectContent,SelectItem,SelectTrigger,SelectValue} from "../ui/select";
import { useState, useEffect } from "react";

interface Field {
  name: string;
  label: string;
  type: "text" | "number" | "select" | "email" | "tel";
  options?: { value: string; label: string }[];
  required?: boolean;
  defaultValue?: string | number;
}

interface EntityDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  fields: Field[];
  initialData?: Record<string, any>;
  onSubmit: (data: Record<string, any>) => void;
  submitLabel?: string;
  mode?: "add" | "edit" | "view";
}

export function EntityDialog({
  open,
  onOpenChange,
  title,
  description,
  fields,
  initialData,
  onSubmit,
  submitLabel = "Save",
  mode = "add",
}: EntityDialogProps) {
  const [formData, setFormData] = useState<Record<string, any>>({});

  useEffect(() => {
    if (open) {
      const defaults: Record<string, any> = {};
      fields.forEach((field) => {
        defaults[field.name] = initialData?.[field.name] ?? field.defaultValue ?? "";
      });
      setFormData(defaults);
    }
  }, [open, initialData, fields]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onOpenChange(false);
  };

  const handleChange = (name: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isViewMode = mode === "view";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] bg-card border-border">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-foreground">{title}</DialogTitle>
            {description && (
              <DialogDescription className="text-muted-foreground">
                {description}
              </DialogDescription>
            )}
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {fields.map((field) => (
              <div key={field.name} className="grid gap-2">
                <Label htmlFor={field.name}>{field.label}</Label>
                {field.type === "select" ? (
                  <Select
                    value={String(formData[field.name] || "")}
                    onValueChange={(value) => handleChange(field.name, value)}
                    disabled={isViewMode}
                  >
                    <SelectTrigger className="bg-background border-border">
                      <SelectValue placeholder={`Select ${field.label.toLowerCase()}`} />
                    </SelectTrigger>
                    <SelectContent>
                      {field.options?.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <Input
                    id={field.name}
                    type={field.type}
                    value={formData[field.name] || ""}
                    onChange={(e) =>
                      handleChange(
                        field.name,
                        field.type === "number" ? Number(e.target.value) : e.target.value
                      )
                    }
                    required={field.required}
                    disabled={isViewMode}
                    className="bg-background border-border"
                  />
                )}
              </div>
            ))}
          </div>
          {!isViewMode && (
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" className="bg-primary hover:bg-primary/90">
                {submitLabel}
              </Button>
            </DialogFooter>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
