import { useState } from "react";
import { Sidebar } from "../components/layout/Sidebar";
import { Header } from "../components/dashboard/Header";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { Progress } from "../components/ui/progress";
import {
  Package,
  Search,
  Filter,
  Plus,
  Download,
  Upload,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  MoreHorizontal,
  Edit,
  Eye,
  Trash2,
  Box,
  MapPin,
  DollarSign,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { useInventoryStore, type InventoryItem } from "../stores/dataStore";
import { EntityDialog } from "../components/modals/EntityDialog";
import { ConfirmDialog } from "../components/modals/ConfirmDialog";
import { ViewDetailsSheet } from "../components/modals/ViewDetailsSheet";
import { toast } from "sonner";

const getStatusBadge = (status: string) => {
  switch (status) {
    case "in-stock":
      return (
        <Badge className="gap-1 bg-success/10 text-success border-success/20">
          <CheckCircle2 className="h-3 w-3" />
          In Stock
        </Badge>
      );
    case "low-stock":
      return (
        <Badge className="gap-1 bg-warning/10 text-warning border-warning/20">
          <AlertTriangle className="h-3 w-3" />
          Low Stock
        </Badge>
      );
    case "critical":
      return (
        <Badge className="gap-1 bg-destructive/10 text-destructive border-destructive/20">
          <AlertTriangle className="h-3 w-3" />
          Critical
        </Badge>
      );
    case "out-of-stock":
      return (
        <Badge className="gap-1 bg-muted text-muted-foreground border-border">
          <XCircle className="h-3 w-3" />
          Out of Stock
        </Badge>
      );
    default:
      return null;
  }
};

const getStockLevel = (quantity: number, minStock: number) => {
  if (quantity === 0) return 0;
  const percentage = (quantity / (minStock * 2)) * 100;
  return Math.min(percentage, 100);
};

const getStockColor = (status: string) => {
  switch (status) {
    case "in-stock":
      return "bg-success";
    case "low-stock":
      return "bg-warning";
    case "critical":
      return "bg-destructive";
    default:
      return "bg-muted";
  }
};

const inventoryFields = [
  { name: "partNumber", label: "Part Number", type: "text" as const, required: true },
  { name: "description", label: "Description", type: "text" as const, required: true },
  {
    name: "category",
    label: "Category",
    type: "select" as const,
    options: [
      { value: "Landing Gear", label: "Landing Gear" },
      { value: "Hardware", label: "Hardware" },
      { value: "Flight Controls", label: "Flight Controls" },
      { value: "Fuel System", label: "Fuel System" },
      { value: "Hydraulics", label: "Hydraulics" },
      { value: "Avionics", label: "Avionics" },
    ],
    required: true,
  },
  {
    name: "condition",
    label: "Condition",
    type: "select" as const,
    options: [
      { value: "New", label: "New" },
      { value: "Serviceable", label: "Serviceable" },
      { value: "Overhauled", label: "Overhauled" },
    ],
    required: true,
  },
  { name: "quantity", label: "Quantity", type: "number" as const, required: true },
  { name: "minStock", label: "Minimum Stock", type: "number" as const, required: true },
  { name: "location", label: "Location", type: "text" as const, required: true },
  { name: "unitPrice", label: "Unit Price ($)", type: "number" as const, required: true },
];

const Inventory = () => {
  const { inventory, addInventoryItem, updateInventoryItem, deleteInventoryItem } = useInventoryStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Modal states
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [viewSheetOpen, setViewSheetOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);

  // Filter inventory
  const filteredInventory = inventory.filter((item) => {
    const matchesSearch =
      searchQuery === "" ||
      item.partNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || item.category.toLowerCase().replace(" ", "-") === categoryFilter;
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const totalValue = inventory.reduce((sum, item) => sum + item.totalValue, 0);
  const totalParts = inventory.reduce((sum, item) => sum + item.quantity, 0);
  const lowStockCount = inventory.filter(
    (item) => item.status === "low-stock" || item.status === "critical"
  ).length;

  const handleAddItem = (data: Record<string, any>) => {
    addInventoryItem({
      partNumber: data.partNumber,
      description: data.description,
      category: data.category,
      condition: data.condition,
      quantity: data.quantity,
      minStock: data.minStock,
      location: data.location,
      unitPrice: data.unitPrice,
    });
    toast.success("Inventory item added successfully");
  };

  const handleEditItem = (data: Record<string, any>) => {
    if (selectedItem) {
      updateInventoryItem(selectedItem.partNumber, {
        description: data.description,
        category: data.category,
        condition: data.condition,
        quantity: data.quantity,
        minStock: data.minStock,
        location: data.location,
        unitPrice: data.unitPrice,
      });
      toast.success("Inventory item updated successfully");
    }
  };

  const handleDeleteItem = () => {
    if (selectedItem) {
      deleteInventoryItem(selectedItem.partNumber);
      toast.success("Inventory item deleted successfully");
    }
  };

  const handleAdjustStock = (item: InventoryItem, adjustment: number) => {
    const newQuantity = Math.max(0, item.quantity + adjustment);
    updateInventoryItem(item.partNumber, { quantity: newQuantity });
    toast.success(`Stock adjusted to ${newQuantity} units`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      <main className="pl-64">
        <Header />

        <div className="p-6">
          {/* Page Title */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Inventory</h1>
              <p className="mt-1 text-muted-foreground">
                Manage your parts inventory, stock levels, and locations
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="gap-2" onClick={() => toast.info("Exporting inventory...")}>
                <Download className="h-4 w-4" />
                Export
              </Button>
              <Button variant="outline" className="gap-2" onClick={() => toast.info("Import dialog opened...")}>
                <Upload className="h-4 w-4" />
                Import
              </Button>
              <Button className="gap-2 bg-primary hover:bg-primary/90" onClick={() => setAddDialogOpen(true)}>
                <Plus className="h-4 w-4" />
                Add Part
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Parts</p>
                    <p className="text-2xl font-bold text-foreground">
                      {totalParts.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-lg bg-primary/10 p-2">
                    <Package className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Value</p>
                    <p className="text-2xl font-bold text-foreground">
                      ${(totalValue / 1000).toFixed(1)}K
                    </p>
                  </div>
                  <div className="rounded-lg bg-success/10 p-2">
                    <DollarSign className="h-5 w-5 text-success" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">SKUs</p>
                    <p className="text-2xl font-bold text-foreground">
                      {inventory.length}
                    </p>
                  </div>
                  <div className="rounded-lg bg-accent/10 p-2">
                    <Box className="h-5 w-5 text-accent" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Low Stock Alerts</p>
                    <p className="text-2xl font-bold text-foreground">{lowStockCount}</p>
                  </div>
                  <div className="rounded-lg bg-warning/10 p-2">
                    <AlertTriangle className="h-5 w-5 text-warning" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <Card className="mb-6 border-border bg-card">
            <CardContent className="p-4">
              <div className="flex flex-wrap items-center gap-4">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search by part number, description..."
                    className="pl-9 bg-background border-border"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-[150px] bg-background border-border">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="landing-gear">Landing Gear</SelectItem>
                    <SelectItem value="hardware">Hardware</SelectItem>
                    <SelectItem value="flight-controls">Flight Controls</SelectItem>
                    <SelectItem value="fuel-system">Fuel System</SelectItem>
                    <SelectItem value="hydraulics">Hydraulics</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[150px] bg-background border-border">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="in-stock">In Stock</SelectItem>
                    <SelectItem value="low-stock">Low Stock</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="icon" className="border-border">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Inventory Table */}
          <Card className="border-border bg-card">
            <CardHeader className="border-b border-border">
              <CardTitle className="text-lg">Parts Inventory ({filteredInventory.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-muted-foreground">Part Number</TableHead>
                    <TableHead className="text-muted-foreground">Description</TableHead>
                    <TableHead className="text-muted-foreground">Category</TableHead>
                    <TableHead className="text-muted-foreground">Condition</TableHead>
                    <TableHead className="text-muted-foreground">Stock Level</TableHead>
                    <TableHead className="text-muted-foreground">Location</TableHead>
                    <TableHead className="text-muted-foreground">Unit Price</TableHead>
                    <TableHead className="text-muted-foreground">Total Value</TableHead>
                    <TableHead className="text-muted-foreground">Status</TableHead>
                    <TableHead className="text-muted-foreground">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInventory.map((item) => (
                    <TableRow key={item.partNumber} className="border-border hover:bg-muted/50">
                      <TableCell className="font-mono font-medium text-primary">
                        {item.partNumber}
                      </TableCell>
                      <TableCell className="text-foreground max-w-[200px] truncate">
                        {item.description}
                      </TableCell>
                      <TableCell className="text-muted-foreground">{item.category}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="border-border">
                          {item.condition}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress
                            value={getStockLevel(item.quantity, item.minStock)}
                            className={`h-2 w-16 ${getStockColor(item.status)}`}
                          />
                          <span className="text-sm text-foreground">
                            {item.quantity} / {item.minStock * 2}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {item.location}
                        </div>
                      </TableCell>
                      <TableCell className="text-foreground">
                        ${item.unitPrice.toLocaleString()}
                      </TableCell>
                      <TableCell className="font-medium text-foreground">
                        ${item.totalValue.toLocaleString()}
                      </TableCell>
                      <TableCell>{getStatusBadge(item.status)}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              className="gap-2"
                              onClick={() => {
                                setSelectedItem(item);
                                setViewSheetOpen(true);
                              }}
                            >
                              <Eye className="h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="gap-2"
                              onClick={() => {
                                setSelectedItem(item);
                                setEditDialogOpen(true);
                              }}
                            >
                              <Edit className="h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="gap-2"
                              onClick={() => handleAdjustStock(item, 10)}
                            >
                              <Plus className="h-4 w-4" />
                              Add 10 Units
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="gap-2"
                              onClick={() => handleAdjustStock(item, -10)}
                            >
                              <Package className="h-4 w-4" />
                              Remove 10 Units
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="gap-2 text-destructive"
                              onClick={() => {
                                setSelectedItem(item);
                                setDeleteDialogOpen(true);
                              }}
                            >
                              <Trash2 className="h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Add Item Dialog */}
      <EntityDialog
        open={addDialogOpen}
        onOpenChange={setAddDialogOpen}
        title="Add Inventory Item"
        description="Add a new part to the inventory."
        fields={inventoryFields}
        onSubmit={handleAddItem}
        submitLabel="Add Item"
        mode="add"
      />

      {/* Edit Item Dialog */}
      <EntityDialog
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        title="Edit Inventory Item"
        description="Update the inventory item details."
        fields={inventoryFields.map(f => f.name === 'partNumber' ? { ...f, required: false } : f)}
        initialData={selectedItem || undefined}
        onSubmit={handleEditItem}
        submitLabel="Save Changes"
        mode="edit"
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Inventory Item"
        description={`Are you sure you want to delete ${selectedItem?.partNumber}? This action cannot be undone.`}
        onConfirm={handleDeleteItem}
        confirmLabel="Delete"
        variant="destructive"
      />

      {/* View Details Sheet */}
      <ViewDetailsSheet
        open={viewSheetOpen}
        onOpenChange={setViewSheetOpen}
        title={selectedItem?.partNumber || "Part Details"}
        description={selectedItem?.description}
        fields={[
          { label: "Part Number", value: selectedItem?.partNumber || "" },
          { label: "Description", value: selectedItem?.description || "" },
          { label: "Category", value: selectedItem?.category || "" },
          { label: "Condition", value: selectedItem?.condition || "", type: "badge" },
          { label: "Quantity", value: selectedItem?.quantity || 0 },
          { label: "Min Stock", value: selectedItem?.minStock || 0 },
          { label: "Location", value: selectedItem?.location || "" },
          { label: "Unit Price", value: selectedItem?.unitPrice || 0, type: "currency" },
          { label: "Total Value", value: selectedItem?.totalValue || 0, type: "currency" },
          { label: "Status", value: selectedItem?.status || "", type: "badge" },
        ]}
        actions={
          <>
            <Button
              variant="outline"
              onClick={() => {
                setViewSheetOpen(false);
                setEditDialogOpen(true);
              }}
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
            <Button onClick={() => selectedItem && handleAdjustStock(selectedItem, 10)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Stock
            </Button>
          </>
        }
      />
    </div>
  );
};

export default Inventory;
