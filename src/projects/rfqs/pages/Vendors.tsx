import { useState } from "react";
import { Sidebar } from "../components/layout/Sidebar";
import { Header } from "../components/dashboard/Header";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Progress } from "../components/ui/progress";
import { Building2, Search, Filter, Plus, Star, Clock, CheckCircle2, AlertTriangle, MoreHorizontal, Eye, Edit, Mail, Phone, MapPin, Trash2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../components/ui/dropdown-menu";
import { useVendorStore,type Vendor } from "../stores/dataStore";
import { EntityDialog } from "../components/modals/EntityDialog";
import { ConfirmDialog } from "../components/modals/ConfirmDialog";
import { ViewDetailsSheet } from "../components/modals/ViewDetailsSheet";
import { toast } from "sonner";

const getStatusBadge = (status: string) => {
  switch (status) {
    case "Preferred": return <Badge className="gap-1 bg-success/10 text-success border-success/20"><Star className="h-3 w-3" />Preferred</Badge>;
    case "Active": return <Badge className="gap-1 bg-primary/10 text-primary border-primary/20"><CheckCircle2 className="h-3 w-3" />Active</Badge>;
    case "Under Review": return <Badge className="gap-1 bg-warning/10 text-warning border-warning/20"><AlertTriangle className="h-3 w-3" />Under Review</Badge>;
    default: return null;
  }
};

const vendorFields = [
  { name: "name", label: "Company Name", type: "text" as const, required: true },
  { name: "contact", label: "Contact Person", type: "text" as const, required: true },
  { name: "email", label: "Email", type: "email" as const, required: true },
  { name: "phone", label: "Phone", type: "tel" as const, required: true },
  { name: "location", label: "Location", type: "text" as const, required: true },
  { name: "category", label: "Category", type: "select" as const, options: [
    { value: "Hardware", label: "Hardware" }, { value: "Landing Gear", label: "Landing Gear" },
    { value: "Flight Controls", label: "Flight Controls" }, { value: "Avionics", label: "Avionics" },
    { value: "Engines", label: "Engines" },
  ], required: true },
  { name: "status", label: "Status", type: "select" as const, options: [
    { value: "Active", label: "Active" }, { value: "Preferred", label: "Preferred" }, { value: "Under Review", label: "Under Review" },
  ], required: true },
  { name: "responseTime", label: "Response Time", type: "text" as const, required: true },
];

const Vendors = () => {
  const { vendors, addVendor, updateVendor, deleteVendor } = useVendorStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [viewSheetOpen, setViewSheetOpen] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);

  const filteredVendors = vendors.filter((v) => searchQuery === "" || v.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleAdd = (data: Record<string, any>) => { addVendor(data as any); toast.success("Vendor added"); };
  const handleEdit = (data: Record<string, any>) => { if (selectedVendor) { updateVendor(selectedVendor.id, data); toast.success("Vendor updated"); } };
  const handleDelete = () => { if (selectedVendor) { deleteVendor(selectedVendor.id); toast.success("Vendor deleted"); } };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="pl-64">
        <Header />
        <div className="p-6">
          <div className="mb-8 flex items-center justify-between">
            <div><h1 className="text-2xl font-bold text-foreground">Vendors</h1><p className="mt-1 text-muted-foreground">Manage supplier relationships</p></div>
            <Button className="gap-2 bg-primary hover:bg-primary/90" onClick={() => setAddDialogOpen(true)}><Plus className="h-4 w-4" />Add Vendor</Button>
          </div>
          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border-border bg-card"><CardContent className="p-4"><div className="flex items-center justify-between"><div><p className="text-sm text-muted-foreground">Total Vendors</p><p className="text-2xl font-bold text-foreground">{vendors.length}</p></div><div className="rounded-lg bg-primary/10 p-2"><Building2 className="h-5 w-5 text-primary" /></div></div></CardContent></Card>
            <Card className="border-border bg-card"><CardContent className="p-4"><div className="flex items-center justify-between"><div><p className="text-sm text-muted-foreground">Preferred</p><p className="text-2xl font-bold text-foreground">{vendors.filter(v => v.status === "Preferred").length}</p></div><div className="rounded-lg bg-success/10 p-2"><Star className="h-5 w-5 text-success" /></div></div></CardContent></Card>
            <Card className="border-border bg-card"><CardContent className="p-4"><div className="flex items-center justify-between"><div><p className="text-sm text-muted-foreground">Avg. Rating</p><p className="text-2xl font-bold text-foreground">{(vendors.reduce((s,v) => s+v.rating, 0) / vendors.length || 0).toFixed(1)}</p></div><div className="rounded-lg bg-warning/10 p-2"><Star className="h-5 w-5 text-warning" /></div></div></CardContent></Card>
            <Card className="border-border bg-card"><CardContent className="p-4"><div className="flex items-center justify-between"><div><p className="text-sm text-muted-foreground">Avg. Response</p><p className="text-2xl font-bold text-foreground">4.2h</p></div><div className="rounded-lg bg-accent/10 p-2"><Clock className="h-5 w-5 text-accent" /></div></div></CardContent></Card>
          </div>
          <Card className="mb-6 border-border bg-card"><CardContent className="p-4"><div className="flex items-center gap-4"><div className="relative flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input placeholder="Search vendors..." className="pl-9 bg-background border-border" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} /></div><Button variant="outline" size="icon"><Filter className="h-4 w-4" /></Button></div></CardContent></Card>
          <Card className="border-border bg-card">
            <CardHeader className="border-b border-border"><CardTitle className="text-lg">All Vendors ({filteredVendors.length})</CardTitle></CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader><TableRow className="border-border"><TableHead>Vendor</TableHead><TableHead>Contact</TableHead><TableHead>Category</TableHead><TableHead>Rating</TableHead><TableHead>On-Time %</TableHead><TableHead>Response</TableHead><TableHead>Orders</TableHead><TableHead>Status</TableHead><TableHead>Actions</TableHead></TableRow></TableHeader>
                <TableBody>
                  {filteredVendors.map((vendor) => (
                    <TableRow key={vendor.id} className="border-border hover:bg-muted/50">
                      <TableCell><div><p className="font-medium text-foreground">{vendor.name}</p><p className="text-sm text-muted-foreground flex items-center gap-1"><MapPin className="h-3 w-3" />{vendor.location}</p></div></TableCell>
                      <TableCell><div><p className="text-foreground">{vendor.contact}</p><p className="text-sm text-muted-foreground">{vendor.email}</p></div></TableCell>
                      <TableCell><Badge variant="outline">{vendor.category}</Badge></TableCell>
                      <TableCell><div className="flex items-center gap-1"><Star className={`h-4 w-4 ${vendor.rating >= 4.5 ? "text-success" : vendor.rating >= 4 ? "text-warning" : "text-destructive"}`} /><span className="font-medium">{vendor.rating}</span></div></TableCell>
                      <TableCell><div className="flex items-center gap-2"><Progress value={vendor.onTimeDelivery} className="h-2 w-16" /><span className="text-sm">{vendor.onTimeDelivery}%</span></div></TableCell>
                      <TableCell className="text-muted-foreground">{vendor.responseTime}</TableCell>
                      <TableCell>{vendor.totalOrders}</TableCell>
                      <TableCell>{getStatusBadge(vendor.status)}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => { setSelectedVendor(vendor); setViewSheetOpen(true); }}><Eye className="h-4 w-4 mr-2" />View</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => { setSelectedVendor(vendor); setEditDialogOpen(true); }}><Edit className="h-4 w-4 mr-2" />Edit</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => toast.info(`Emailing ${vendor.email}`)}><Mail className="h-4 w-4 mr-2" />Email</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => toast.info(`Calling ${vendor.phone}`)}><Phone className="h-4 w-4 mr-2" />Call</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive" onClick={() => { setSelectedVendor(vendor); setDeleteDialogOpen(true); }}><Trash2 className="h-4 w-4 mr-2" />Delete</DropdownMenuItem>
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
      <EntityDialog open={addDialogOpen} onOpenChange={setAddDialogOpen} title="Add Vendor" fields={vendorFields} onSubmit={handleAdd} submitLabel="Add Vendor" mode="add" />
      <EntityDialog open={editDialogOpen} onOpenChange={setEditDialogOpen} title="Edit Vendor" fields={vendorFields} initialData={selectedVendor || undefined} onSubmit={handleEdit} submitLabel="Save" mode="edit" />
      <ConfirmDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen} title="Delete Vendor" description={`Delete ${selectedVendor?.name}?`} onConfirm={handleDelete} confirmLabel="Delete" variant="destructive" />
      <ViewDetailsSheet open={viewSheetOpen} onOpenChange={setViewSheetOpen} title={selectedVendor?.name || ""} fields={[{ label: "Contact", value: selectedVendor?.contact || "" }, { label: "Email", value: selectedVendor?.email || "" }, { label: "Phone", value: selectedVendor?.phone || "" }, { label: "Location", value: selectedVendor?.location || "" }, { label: "Category", value: selectedVendor?.category || "" }, { label: "Rating", value: selectedVendor?.rating || 0 }, { label: "On-Time", value: `${selectedVendor?.onTimeDelivery || 0}%` }, { label: "Status", value: selectedVendor?.status || "", type: "badge" }]} />
    </div>
  );
};

export default Vendors;
