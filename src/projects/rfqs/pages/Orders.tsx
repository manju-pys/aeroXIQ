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
import {
  ShoppingCart,
  Search,
  Filter,
  Plus,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  XCircle,
  DollarSign,
  MoreHorizontal,
  Eye,
  FileText,
  Printer,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { useOrderStore,type Order } from "../stores/dataStore";
import { EntityDialog } from "../components/modals/EntityDialog";
import { ViewDetailsSheet } from "../components/modals/ViewDetailsSheet";
import { toast } from "sonner";

const getStatusBadge = (status: string) => {
  switch (status) {
    case "Pending":
      return (
        <Badge className="gap-1 bg-warning/10 text-warning border-warning/20">
          <Clock className="h-3 w-3" />
          Pending
        </Badge>
      );
    case "Processing":
      return (
        <Badge className="gap-1 bg-primary/10 text-primary border-primary/20">
          <Package className="h-3 w-3" />
          Processing
        </Badge>
      );
    case "Shipped":
      return (
        <Badge className="gap-1 bg-accent/10 text-accent border-accent/20">
          <Truck className="h-3 w-3" />
          Shipped
        </Badge>
      );
    case "Delivered":
      return (
        <Badge className="gap-1 bg-success/10 text-success border-success/20">
          <CheckCircle2 className="h-3 w-3" />
          Delivered
        </Badge>
      );
    case "Cancelled":
      return (
        <Badge className="gap-1 bg-destructive/10 text-destructive border-destructive/20">
          <XCircle className="h-3 w-3" />
          Cancelled
        </Badge>
      );
    default:
      return null;
  }
};

const getPaymentBadge = (status: string) => {
  switch (status) {
    case "Paid":
      return <Badge className="bg-success/10 text-success border-success/20">Paid</Badge>;
    case "Awaiting":
      return <Badge className="bg-warning/10 text-warning border-warning/20">Awaiting</Badge>;
    case "Partial":
      return <Badge className="bg-accent/10 text-accent border-accent/20">Partial</Badge>;
    case "Refunded":
      return <Badge className="bg-muted text-muted-foreground border-border">Refunded</Badge>;
    default:
      return null;
  }
};

const orderFields = [
  { name: "quoteId", label: "Quote ID", type: "text" as const, required: true },
  { name: "customer", label: "Customer", type: "text" as const, required: true },
  { name: "parts", label: "Number of Parts", type: "number" as const, required: true },
  { name: "totalValue", label: "Total Value ($)", type: "number" as const, required: true },
  {
    name: "paymentStatus",
    label: "Payment Status",
    type: "select" as const,
    options: [
      { value: "Awaiting", label: "Awaiting" },
      { value: "Partial", label: "Partial" },
      { value: "Paid", label: "Paid" },
    ],
    required: true,
  },
  { name: "expectedShip", label: "Expected Ship Date", type: "text" as const, required: true },
];

const Orders = () => {
  const { orders, addOrder, updateOrderStatus, updatePaymentStatus } = useOrderStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [paymentFilter, setPaymentFilter] = useState("all");

  // Modal states
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [viewSheetOpen, setViewSheetOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Filter orders
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      searchQuery === "" ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.quoteId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status.toLowerCase() === statusFilter;
    const matchesPayment = paymentFilter === "all" || order.paymentStatus.toLowerCase() === paymentFilter;
    return matchesSearch && matchesStatus && matchesPayment;
  });

  const totalOrders = orders.length;
  const totalRevenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.totalValue, 0);
  const pendingOrders = orders.filter(
    (o) => o.status === "Pending" || o.status === "Processing"
  ).length;
  const shippedOrders = orders.filter(
    (o) => o.status === "Shipped" || o.status === "Delivered"
  ).length;

  const handleAddOrder = (data: Record<string, any>) => {
    addOrder({
      quoteId: data.quoteId,
      customer: data.customer,
      parts: data.parts,
      totalValue: data.totalValue,
      status: "Pending",
      paymentStatus: data.paymentStatus,
      expectedShip: data.expectedShip,
    });
    toast.success("Order created successfully");
  };

  const handleStatusChange = (order: Order, status: Order["status"]) => {
    updateOrderStatus(order.id, status);
    toast.success(`Order status changed to ${status}`);
  };

  const handlePaymentChange = (order: Order, paymentStatus: Order["paymentStatus"]) => {
    updatePaymentStatus(order.id, paymentStatus);
    toast.success(`Payment status changed to ${paymentStatus}`);
  };

  const handlePrintInvoice = (order: Order) => {
    toast.success(`Generating invoice for ${order.id}...`);
  };

  const handlePrintPackingSlip = (order: Order) => {
    toast.success(`Generating packing slip for ${order.id}...`);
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
              <h1 className="text-2xl font-bold text-foreground">Orders</h1>
              <p className="mt-1 text-muted-foreground">
                Track and manage purchase orders and shipments
              </p>
            </div>
            <div className="flex gap-3">
              <Button className="gap-2 bg-primary hover:bg-primary/90" onClick={() => setAddDialogOpen(true)}>
                <Plus className="h-4 w-4" />
                New Order
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Orders</p>
                    <p className="text-2xl font-bold text-foreground">{totalOrders}</p>
                  </div>
                  <div className="rounded-lg bg-primary/10 p-2">
                    <ShoppingCart className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Revenue</p>
                    <p className="text-2xl font-bold text-foreground">
                      ${(totalRevenue / 1000).toFixed(1)}K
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
                    <p className="text-sm text-muted-foreground">In Progress</p>
                    <p className="text-2xl font-bold text-foreground">{pendingOrders}</p>
                  </div>
                  <div className="rounded-lg bg-warning/10 p-2">
                    <Package className="h-5 w-5 text-warning" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Shipped/Delivered</p>
                    <p className="text-2xl font-bold text-foreground">{shippedOrders}</p>
                  </div>
                  <div className="rounded-lg bg-accent/10 p-2">
                    <Truck className="h-5 w-5 text-accent" />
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
                    placeholder="Search orders, customers..."
                    className="pl-9 bg-background border-border"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[150px] bg-background border-border">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="shipped">Shipped</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={paymentFilter} onValueChange={setPaymentFilter}>
                  <SelectTrigger className="w-[150px] bg-background border-border">
                    <SelectValue placeholder="Payment" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Payments</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                    <SelectItem value="awaiting">Awaiting</SelectItem>
                    <SelectItem value="partial">Partial</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="icon" className="border-border">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Orders Table */}
          <Card className="border-border bg-card">
            <CardHeader className="border-b border-border">
              <CardTitle className="text-lg">All Orders ({filteredOrders.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-muted-foreground">Order ID</TableHead>
                    <TableHead className="text-muted-foreground">Quote</TableHead>
                    <TableHead className="text-muted-foreground">Customer</TableHead>
                    <TableHead className="text-muted-foreground">Parts</TableHead>
                    <TableHead className="text-muted-foreground">Value</TableHead>
                    <TableHead className="text-muted-foreground">Status</TableHead>
                    <TableHead className="text-muted-foreground">Payment</TableHead>
                    <TableHead className="text-muted-foreground">Created</TableHead>
                    <TableHead className="text-muted-foreground">Ship Date</TableHead>
                    <TableHead className="text-muted-foreground">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.map((order) => (
                    <TableRow key={order.id} className="border-border hover:bg-muted/50">
                      <TableCell className="font-medium text-foreground">
                        {order.id}
                      </TableCell>
                      <TableCell className="text-primary font-mono text-sm">
                        {order.quoteId}
                      </TableCell>
                      <TableCell className="text-foreground">{order.customer}</TableCell>
                      <TableCell className="text-foreground">{order.parts}</TableCell>
                      <TableCell className="font-medium text-foreground">
                        ${order.totalValue.toLocaleString()}
                      </TableCell>
                      <TableCell>{getStatusBadge(order.status)}</TableCell>
                      <TableCell>{getPaymentBadge(order.paymentStatus)}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {order.createdAt}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {order.expectedShip}
                      </TableCell>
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
                                setSelectedOrder(order);
                                setViewSheetOpen(true);
                              }}
                            >
                              <Eye className="h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="gap-2"
                              onClick={() => handlePrintInvoice(order)}
                            >
                              <FileText className="h-4 w-4" />
                              View Invoice
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="gap-2"
                              onClick={() => handlePrintPackingSlip(order)}
                            >
                              <Printer className="h-4 w-4" />
                              Print Packing Slip
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            {order.status === "Pending" && (
                              <DropdownMenuItem
                                className="gap-2"
                                onClick={() => handleStatusChange(order, "Processing")}
                              >
                                <Package className="h-4 w-4" />
                                Start Processing
                              </DropdownMenuItem>
                            )}
                            {order.status === "Processing" && (
                              <DropdownMenuItem
                                className="gap-2"
                                onClick={() => handleStatusChange(order, "Shipped")}
                              >
                                <Truck className="h-4 w-4" />
                                Mark as Shipped
                              </DropdownMenuItem>
                            )}
                            {order.status === "Shipped" && (
                              <DropdownMenuItem
                                className="gap-2"
                                onClick={() => handleStatusChange(order, "Delivered")}
                              >
                                <CheckCircle2 className="h-4 w-4 text-success" />
                                Mark as Delivered
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuSeparator />
                            {order.paymentStatus === "Awaiting" && (
                              <>
                                <DropdownMenuItem
                                  className="gap-2"
                                  onClick={() => handlePaymentChange(order, "Partial")}
                                >
                                  <DollarSign className="h-4 w-4" />
                                  Mark Partial Payment
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  className="gap-2"
                                  onClick={() => handlePaymentChange(order, "Paid")}
                                >
                                  <CheckCircle2 className="h-4 w-4 text-success" />
                                  Mark as Paid
                                </DropdownMenuItem>
                              </>
                            )}
                            {order.paymentStatus === "Partial" && (
                              <DropdownMenuItem
                                className="gap-2"
                                onClick={() => handlePaymentChange(order, "Paid")}
                              >
                                <CheckCircle2 className="h-4 w-4 text-success" />
                                Mark as Paid
                              </DropdownMenuItem>
                            )}
                            {order.status !== "Cancelled" && order.status !== "Delivered" && (
                              <>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  className="gap-2 text-destructive"
                                  onClick={() => handleStatusChange(order, "Cancelled")}
                                >
                                  <XCircle className="h-4 w-4" />
                                  Cancel Order
                                </DropdownMenuItem>
                              </>
                            )}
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

      {/* Add Order Dialog */}
      <EntityDialog
        open={addDialogOpen}
        onOpenChange={setAddDialogOpen}
        title="Create New Order"
        description="Create a new purchase order."
        fields={orderFields}
        onSubmit={handleAddOrder}
        submitLabel="Create Order"
        mode="add"
      />

      {/* View Details Sheet */}
      <ViewDetailsSheet
        open={viewSheetOpen}
        onOpenChange={setViewSheetOpen}
        title={selectedOrder?.id || "Order Details"}
        description={`Order for ${selectedOrder?.customer}`}
        fields={[
          { label: "Order ID", value: selectedOrder?.id || "" },
          { label: "Quote ID", value: selectedOrder?.quoteId || "" },
          { label: "Customer", value: selectedOrder?.customer || "" },
          { label: "Parts", value: selectedOrder?.parts || 0 },
          { label: "Total Value", value: selectedOrder?.totalValue || 0, type: "currency" },
          { label: "Status", value: selectedOrder?.status || "", type: "badge" },
          { label: "Payment Status", value: selectedOrder?.paymentStatus || "", type: "badge" },
          { label: "Created", value: selectedOrder?.createdAt || "" },
          { label: "Expected Ship", value: selectedOrder?.expectedShip || "" },
        ]}
        actions={
          <>
            <Button variant="outline" onClick={() => selectedOrder && handlePrintInvoice(selectedOrder)}>
              <FileText className="h-4 w-4 mr-2" />
              Invoice
            </Button>
            <Button variant="outline" onClick={() => selectedOrder && handlePrintPackingSlip(selectedOrder)}>
              <Printer className="h-4 w-4 mr-2" />
              Packing Slip
            </Button>
          </>
        }
      />
    </div>
  );
};

export default Orders;
