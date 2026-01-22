import { useState } from "react";
import { useNavigate } from "react-router-dom";
// import { AppLayout } from "@/components/layout/AppLayout";
import { AppLayout } from "../components/layout/AppLayout";
// import { mockPartsInventory, PartInventory } from "@/data/mockData";
import { mockAOGRequests,mockPartsInventory, type PartInventory } from "../data/mockData";
// import { Input } from "@/components/ui/input";
import { Input } from "../components/ui/input";
// import { Button } from "@/components/ui/button";
import { Button } from "../components/ui/button";
// import { Badge } from "@/components/ui/badge";
import { Badge } from "../components/ui/badge";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Card, CardContent,CardHeader,CardTitle,CardDescription} from "../components/ui/card";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
import { Table,TableBody, TableCell,TableHead,TableHeader,TableRow} from "../components/ui/table";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
import { Dialog,DialogContent,DialogDescription,DialogHeader,DialogTitle,DialogTrigger } from "../components/ui/dialog";
import {
  Search,
  Package,
  MapPin,
  Clock,
  FileCheck,
  Plus,
  Eye,
} from "lucide-react";
// import { cn } from "@/lib/utils";
import { cn } from "../lib/utils";
import { toast } from "sonner";

export default function PartsInventory() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPart, setSelectedPart] = useState<PartInventory | null>(null);

  const handleAddToQuote = (part: PartInventory) => {
    toast.success(`${part.partNumber} added to quote`, {
      description: "Redirecting to quote submission...",
    });
    navigate("/quotes");
  };

  const filteredParts = mockPartsInventory.filter((part) => {
    const query = searchQuery.toLowerCase();
    return (
      part.partNumber.toLowerCase().includes(query) ||
      part.description.toLowerCase().includes(query) ||
      part.ataChapter.toLowerCase().includes(query) ||
      part.applicableAircraft.some((a) => a.toLowerCase().includes(query))
    );
  });

  const getStockStatus = (part: PartInventory) => {
    const totalStock = part.locations.reduce((sum, loc) => sum + loc.stock, 0);
    if (totalStock === 0) return { label: "Out of Stock", variant: "destructive" as const };
    if (totalStock <= 2) return { label: "Low Stock", variant: "secondary" as const };
    return { label: "In Stock", variant: "default" as const };
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Parts Inventory</h1>
            <p className="text-muted-foreground">
              Search and manage your parts catalog with real-time availability
            </p>
          </div>
        </div>

        {/* Search */}
        <Card>
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search by part number, description, ATA chapter, or aircraft type..."
                className="pl-12 h-12 text-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-medium text-foreground">{filteredParts.length}</span> parts
          </p>
        </div>

        {/* Parts Table */}
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Part Number</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>ATA</TableHead>
                <TableHead>Condition</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Unit Price</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredParts.map((part) => {
                const stockStatus = getStockStatus(part);
                const totalStock = part.locations.reduce((sum, loc) => sum + loc.stock, 0);

                return (
                  <TableRow key={part.id} className="hover:bg-muted/50">
                    <TableCell>
                      <span className="font-mono text-primary">{part.partNumber}</span>
                    </TableCell>
                    <TableCell>
                      <div className="max-w-xs">
                        <p className="font-medium text-foreground truncate">
                          {part.description}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {part.applicableAircraft.join(", ")}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-muted-foreground">{part.ataChapter}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {part.condition}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Badge variant={stockStatus.variant}>{stockStatus.label}</Badge>
                        <span className="text-sm text-muted-foreground">({totalStock})</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-semibold text-foreground">
                        {formatCurrency(part.unitPrice)}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setSelectedPart(part)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle className="font-mono text-primary">
                                {part.partNumber}
                              </DialogTitle>
                              <DialogDescription>{part.description}</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-6 py-4">
                              {/* Part Details */}
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                  <p className="text-sm text-muted-foreground">ATA Chapter</p>
                                  <p className="font-medium">{part.ataChapter}</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-sm text-muted-foreground">Condition</p>
                                  <Badge variant="outline" className="capitalize">
                                    {part.condition}
                                  </Badge>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-sm text-muted-foreground">Unit Price</p>
                                  <p className="font-bold text-lg">
                                    {formatCurrency(part.unitPrice)}
                                  </p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-sm text-muted-foreground">Certifications</p>
                                  <div className="flex gap-1 flex-wrap">
                                    {part.certifications.map((cert) => (
                                      <Badge key={cert} variant="secondary" className="text-xs">
                                        {cert}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              </div>

                              {/* Applicable Aircraft */}
                              <div className="space-y-2">
                                <p className="text-sm font-medium text-muted-foreground">
                                  Applicable Aircraft
                                </p>
                                <div className="flex gap-2 flex-wrap">
                                  {part.applicableAircraft.map((aircraft) => (
                                    <Badge key={aircraft} variant="outline">
                                      {aircraft}
                                    </Badge>
                                  ))}
                                </div>
                              </div>

                              {/* Warehouse Locations */}
                              <div className="space-y-3">
                                <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                  <MapPin className="h-4 w-4" />
                                  Stock by Location
                                </p>
                                <div className="space-y-2">
                                  {part.locations.map((loc) => (
                                    <div
                                      key={loc.warehouse}
                                      className={cn(
                                        "flex items-center justify-between p-3 rounded-lg border",
                                        loc.stock > 0
                                          ? "bg-status-success/10 border-status-success/30"
                                          : "bg-muted border-border"
                                      )}
                                    >
                                      <div className="flex items-center gap-3">
                                        <Package className="h-4 w-4 text-muted-foreground" />
                                        <span className="font-medium">{loc.warehouse}</span>
                                      </div>
                                      <div className="flex items-center gap-4">
                                        <div className="flex items-center gap-1 text-sm">
                                          <Clock className="h-3 w-3 text-muted-foreground" />
                                          <span className="text-muted-foreground">
                                            {loc.leadTime}
                                          </span>
                                        </div>
                                        <Badge
                                          variant={loc.stock > 0 ? "default" : "secondary"}
                                          className={cn(
                                            loc.stock > 0 && "bg-status-success text-status-success-foreground"
                                          )}
                                        >
                                          {loc.stock} units
                                        </Badge>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Add to Quote Button */}
                              <Button 
                                className="w-full bg-primary hover:bg-primary/90"
                                onClick={() => handleAddToQuote(part)}
                              >
                                <Plus className="h-4 w-4 mr-2" />
                                Add to Quote
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleAddToQuote(part)}
                        >
                          <Plus className="h-4 w-4 mr-1" />
                          Quote
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Card>

        {filteredParts.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg">No parts found</p>
            <p className="text-sm">Try adjusting your search query</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
