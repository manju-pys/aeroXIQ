import { Sheet, SheetContent,SheetDescription,SheetHeader,SheetTitle} from "../ui/sheet";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";

interface DetailField {
  label: string;
  value: string | number | React.ReactNode;
  type?: "text" | "badge" | "currency" | "custom";
  badgeVariant?: string;
}

interface ViewDetailsSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  fields: DetailField[];
  actions?: React.ReactNode;
}

export function ViewDetailsSheet({
  open,
  onOpenChange,
  title,
  description,
  fields,
  actions,
}: ViewDetailsSheetProps) {
  const renderValue = (field: DetailField) => {
    if (field.type === "badge") {
      return (
        <Badge variant="outline" className={field.badgeVariant}>
          {field.value}
        </Badge>
      );
    }
    if (field.type === "currency") {
      return (
        <span className="font-semibold text-foreground">
          ${Number(field.value).toLocaleString()}
        </span>
      );
    }
    if (field.type === "custom") {
      return field.value;
    }
    return <span className="text-foreground">{field.value}</span>;
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="bg-card border-border overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-foreground">{title}</SheetTitle>
          {description && (
            <SheetDescription className="text-muted-foreground">
              {description}
            </SheetDescription>
          )}
        </SheetHeader>
        <div className="mt-6 space-y-4">
          {fields.map((field, index) => (
            <div key={index}>
              <div className="flex justify-between items-start py-2">
                <span className="text-sm text-muted-foreground">{field.label}</span>
                <div className="text-right">{renderValue(field)}</div>
              </div>
              {index < fields.length - 1 && <Separator className="bg-border" />}
            </div>
          ))}
        </div>
        {actions && (
          <div className="mt-6 flex gap-2">
            {actions}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
