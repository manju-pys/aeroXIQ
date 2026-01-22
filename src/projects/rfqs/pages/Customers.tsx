import { useState } from "react";
import { Sidebar } from "../components/layout/Sidebar";
import { Header } from "../components/dashboard/Header";
import { Card,CardContent,CardHeader,CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Table,TableBody,TableCell, TableHead,TableHeader,TableRow} from "../components/ui/table";
import { Users, Search, Filter, Plus, DollarSign, TrendingUp, ShoppingCart, MoreHorizontal, Eye, Edit, Mail, Phone, MapPin, Plane, Trash2 } from "lucide-react";
import { DropdownMenu,DropdownMenuContent,DropdownMenuItem, DropdownMenuSeparator,DropdownMenuTrigger} from "../components/ui/dropdown-menu";
import { useCustomerStore, type Customer } from "../stores/dataStore";
import { EntityDialog } from "../components/modals/EntityDialog";
import { ConfirmDialog } from "../components/modals/ConfirmDialog";
import { ViewDetailsSheet } from "../components/modals/ViewDetailsSheet";
import { toast } from "sonner";

const getStatusBadge = (status: string) => {
  if (status === "VIP") return <Badge className="gap-1 bg-accent/10 text-accent border-accent/20"><TrendingUp className="h-3 w-3" />VIP</Badge>;
  return <Badge className="gap-1 bg-success/10 text-success border-success/20">Active</Badge>;
};

const getTypeBadge = (type: string) => {
  if (type === "Major Airline") return <Badge variant="outline" className="gap-1 border-primary/30 text-primary"><Plane className="h-3 w-3" />Major Airline</Badge>;
  if (type === "MRO") return <Badge variant="outline" className="border-warning/30 text-warning">MRO</Badge>;
  if (type === "Cargo") return <Badge variant="outline" className="border-accent/30 text-accent">Cargo</Badge>;
  return <Badge variant="outline">{type}</Badge>;
};

const customerFields = [
  { name: "name", label: "Company Name", type: "text" as const, required: true },
  { name: "contact", label: "Contact Person", type: "text" as const, required: true },
  { name: "email", label: "Email", type: "email" as const, required: true },
  { name: "phone", label: "Phone", type: "tel" as const, required: true },
  { name: "location", label: "Location", type: "text" as const, required: true },
  { name: "type", label: "Type", type: "select" as const, options: [
    { value: "Major Airline", label: "Major Airline" }, { value: "MRO", label: "MRO" },
    { value: "Cargo", label: "Cargo" }, { value: "Regional", label: "Regional" }, { value: "Private", label: "Private" },
  ], required: true },
  { name: "status", label: "Status", type: "select" as const, options: [
    { value: "Active", label: "Active" }, { value: "VIP", label: "VIP" }, { value: "Inactive", label: "Inactive" },
  ], required: true },
];

const Customers = () => {
  const { customers, addCustomer, updateCustomer, deleteCustomer } = useCustomerStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [viewSheetOpen, setViewSheetOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const filteredCustomers = customers.filter((c) => searchQuery === "" || c.name.toLowerCase().includes(searchQuery.toLowerCase()));
  const totalRevenue = customers.reduce((sum, c) => sum + c.totalSpend, 0);

  const handleAdd = (data: Record<string, any>) => { addCustomer(data as any); toast.success("Customer added"); };
  const handleEdit = (data: Record<string, any>) => { if (selectedCustomer) { updateCustomer(selectedCustomer.id, data); toast.success("Customer updated"); } };
  const handleDelete = () => { if (selectedCustomer) { deleteCustomer(selectedCustomer.id); toast.success("Customer deleted"); } };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="pl-64">
        <Header />
        <div className="p-6">
          <div className="mb-8 flex items-center justify-between">
            <div><h1 className="text-2xl font-bold text-foreground">Customers</h1><p className="mt-1 text-muted-foreground">Manage customer relationships</p></div>
            <Button className="gap-2 bg-primary hover:bg-primary/90" onClick={() => setAddDialogOpen(true)}><Plus className="h-4 w-4" />Add Customer</Button>
          </div>
          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border-border bg-card"><CardContent className="p-4"><div className="flex items-center justify-between"><div><p className="text-sm text-muted-foreground">Total Customers</p><p className="text-2xl font-bold text-foreground">{customers.length}</p></div><div className="rounded-lg bg-primary/10 p-2"><Users className="h-5 w-5 text-primary" /></div></div></CardContent></Card>
            <Card className="border-border bg-card"><CardContent className="p-4"><div className="flex items-center justify-between"><div><p className="text-sm text-muted-foreground">Total Revenue</p><p className="text-2xl font-bold text-foreground">${(totalRevenue / 1000000).toFixed(1)}M</p></div><div className="rounded-lg bg-success/10 p-2"><DollarSign className="h-5 w-5 text-success" /></div></div></CardContent></Card>
            <Card className="border-border bg-card"><CardContent className="p-4"><div className="flex items-center justify-between"><div><p className="text-sm text-muted-foreground">VIP Customers</p><p className="text-2xl font-bold text-foreground">{customers.filter(c => c.status === "VIP").length}</p></div><div className="rounded-lg bg-accent/10 p-2"><TrendingUp className="h-5 w-5 text-accent" /></div></div></CardContent></Card>
            <Card className="border-border bg-card"><CardContent className="p-4"><div className="flex items-center justify-between"><div><p className="text-sm text-muted-foreground">Total Orders</p><p className="text-2xl font-bold text-foreground">{customers.reduce((s,c) => s+c.totalOrders, 0)}</p></div><div className="rounded-lg bg-warning/10 p-2"><ShoppingCart className="h-5 w-5 text-warning" /></div></div></CardContent></Card>
          </div>
          <Card className="mb-6 border-border bg-card"><CardContent className="p-4"><div className="flex items-center gap-4"><div className="relative flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input placeholder="Search customers..." className="pl-9 bg-background border-border" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} /></div><Button variant="outline" size="icon"><Filter className="h-4 w-4" /></Button></div></CardContent></Card>
          <Card className="border-border bg-card">
            <CardHeader className="border-b border-border"><CardTitle className="text-lg">All Customers ({filteredCustomers.length})</CardTitle></CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader><TableRow className="border-border"><TableHead>Customer</TableHead><TableHead>Contact</TableHead><TableHead>Type</TableHead><TableHead>Orders</TableHead><TableHead>Total Spend</TableHead><TableHead>Avg. Order</TableHead><TableHead>Last Order</TableHead><TableHead>Status</TableHead><TableHead>Actions</TableHead></TableRow></TableHeader>
                <TableBody>
                  {filteredCustomers.map((customer) => (
                    <TableRow key={customer.id} className="border-border hover:bg-muted/50">
                      <TableCell><div><p className="font-medium text-foreground">{customer.name}</p><p className="text-sm text-muted-foreground flex items-center gap-1"><MapPin className="h-3 w-3" />{customer.location}</p></div></TableCell>
                      <TableCell><div><p className="text-foreground">{customer.contact}</p><p className="text-sm text-muted-foreground">{customer.email}</p></div></TableCell>
                      <TableCell>{getTypeBadge(customer.type)}</TableCell>
                      <TableCell>{customer.totalOrders}</TableCell>
                      <TableCell className="font-medium">${(customer.totalSpend / 1000).toFixed(0)}K</TableCell>
                      <TableCell>${customer.avgOrderValue.toLocaleString()}</TableCell>
                      <TableCell className="text-muted-foreground">{customer.lastOrder}</TableCell>
                      <TableCell>{getStatusBadge(customer.status)}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => { setSelectedCustomer(customer); setViewSheetOpen(true); }}><Eye className="h-4 w-4 mr-2" />View</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => { setSelectedCustomer(customer); setEditDialogOpen(true); }}><Edit className="h-4 w-4 mr-2" />Edit</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => toast.info(`Emailing ${customer.email}`)}><Mail className="h-4 w-4 mr-2" />Email</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => toast.info(`Calling ${customer.phone}`)}><Phone className="h-4 w-4 mr-2" />Call</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive" onClick={() => { setSelectedCustomer(customer); setDeleteDialogOpen(true); }}><Trash2 className="h-4 w-4 mr-2" />Delete</DropdownMenuItem>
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
      <EntityDialog open={addDialogOpen} onOpenChange={setAddDialogOpen} title="Add Customer" fields={customerFields} onSubmit={handleAdd} submitLabel="Add Customer" mode="add" />
      <EntityDialog open={editDialogOpen} onOpenChange={setEditDialogOpen} title="Edit Customer" fields={customerFields} initialData={selectedCustomer || undefined} onSubmit={handleEdit} submitLabel="Save" mode="edit" />
      <ConfirmDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen} title="Delete Customer" description={`Delete ${selectedCustomer?.name}?`} onConfirm={handleDelete} confirmLabel="Delete" variant="destructive" />
      <ViewDetailsSheet open={viewSheetOpen} onOpenChange={setViewSheetOpen} title={selectedCustomer?.name || ""} fields={[{ label: "Contact", value: selectedCustomer?.contact || "" }, { label: "Email", value: selectedCustomer?.email || "" }, { label: "Phone", value: selectedCustomer?.phone || "" }, { label: "Location", value: selectedCustomer?.location || "" }, { label: "Type", value: selectedCustomer?.type || "" }, { label: "Total Orders", value: selectedCustomer?.totalOrders || 0 }, { label: "Total Spend", value: selectedCustomer?.totalSpend || 0, type: "currency" }, { label: "Status", value: selectedCustomer?.status || "", type: "badge" }]} />
    </div>
  );
};

export default Customers;
