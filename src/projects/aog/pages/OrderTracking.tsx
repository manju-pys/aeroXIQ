import { useState } from "react";
import { AppLayout } from "../components/layout/AppLayout";
import { mockOrders, type Order } from "../data/mockData";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent,CardHeader,CardTitle,CardDescription} from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Table,TableBody, TableCell,TableHead,TableHeader,TableRow} from "../components/ui/table";
import { Select,SelectContent,SelectItem,SelectTrigger,SelectValue } from "../components/ui/select";
import { Dialog,DialogContent,DialogDescription,DialogHeader,DialogTitle,DialogTrigger } from "../components/ui/dialog";
import {
  Search,
  Truck,
  Package,
  CheckCircle2,
  Clock,
  MapPin,
  ExternalLink,
  Eye,
  Filter,
} from "lucide-react";
import { cn } from "../lib/utils";
import { toast } from "sonner";

type OrderStatus = Order["status"];

const statusConfig: Record<
  OrderStatus,
  { label: string; color: string; icon: React.ElementType }
> = {
  confirmed: {
    label: "Confirmed",
    color: "bg-status-standard text-status-standard-foreground",
    icon: CheckCircle2,
  },
  processing: {
    label: "Processing",
    color: "bg-status-urgent text-status-urgent-foreground",
    icon: Package,
  },
  shipped: {
    label: "Shipped",
    color: "bg-primary text-primary-foreground",
    icon: Truck,
  },
  in_transit: {
    label: "In Transit",
    color: "bg-status-urgent text-status-urgent-foreground",
    icon: Truck,
  },
  delivered: {
    label: "Delivered",
    color: "bg-status-success text-status-success-foreground",
    icon: CheckCircle2,
  },
};

export default function OrderTracking() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = mockOrders.filter((order) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      order.id.toLowerCase().includes(query) ||
      order.tailNumber.toLowerCase().includes(query) ||
      order.operator.toLowerCase().includes(query) ||
      order.trackingNumber?.toLowerCase().includes(query);

    const matchesStatus = statusFilter === "all" || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  const getTimeUntilDelivery = (date?: Date) => {
    if (!date) return null;
    const now = new Date();
    const diff = date.getTime() - now.getTime();
    if (diff < 0) return "Arrived";
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  const activeOrders = mockOrders.filter(
    (o) => o.status !== "delivered"
  ).length;
  const inTransitCount = mockOrders.filter(
    (o) => o.status === "in_transit" || o.status === "shipped"
  ).length;

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Order & Shipment Tracking</h1>
            <p className="text-muted-foreground">
              Monitor order status and track shipments in real-time
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Orders</p>
                  <p className="text-3xl font-bold">{activeOrders}</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Package className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">In Transit</p>
                  <p className="text-3xl font-bold">{inTransitCount}</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-status-urgent/10 flex items-center justify-center">
                  <Truck className="h-6 w-6 text-status-urgent" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Delivered Today</p>
                  <p className="text-3xl font-bold">1</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-status-success/10 flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-status-success" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by order ID, tracking number, or operator..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="shipped">Shipped</SelectItem>
                  <SelectItem value="in_transit">In Transit</SelectItem>
                  <SelectItem value="delivered">Delivered</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Orders Table */}
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Aircraft / Operator</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Carrier & Tracking</TableHead>
                <TableHead>ETA</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => {
                const config = statusConfig[order.status];
                const StatusIcon = config.icon;
                const eta = getTimeUntilDelivery(order.estimatedDelivery);

                return (
                  <TableRow key={order.id} className="hover:bg-muted/50">
                    <TableCell>
                      <div>
                        <span className="font-mono font-medium text-foreground">
                          {order.id}
                        </span>
                        <p className="text-xs text-muted-foreground">
                          AOG: {order.aogRequestId}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <span className="font-semibold">{order.tailNumber}</span>
                        <p className="text-sm text-muted-foreground">{order.operator}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={cn("gap-1", config.color)}>
                        <StatusIcon className="h-3 w-3" />
                        {config.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {order.trackingNumber ? (
                        <div>
                          <span className="font-medium">{order.carrier}</span>
                          <div className="flex items-center gap-1">
                            <span className="text-sm font-mono text-muted-foreground">
                              {order.trackingNumber}
                            </span>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-6 w-6 p-0"
                              onClick={() => {
                                toast.info("Opening tracking page", {
                                  description: `Tracking: ${order.trackingNumber}`,
                                });
                                window.open(`https://www.google.com/search?q=${order.carrier}+tracking+${order.trackingNumber}`, '_blank');
                              }}
                            >
                              <ExternalLink className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {order.status === "delivered" ? (
                        <div className="flex items-center gap-1 text-status-success">
                          <CheckCircle2 className="h-4 w-4" />
                          <span>Delivered</span>
                        </div>
                      ) : eta ? (
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span
                            className={cn(
                              "font-medium",
                              eta.includes("h") && parseInt(eta) <= 2 && "text-status-urgent"
                            )}
                          >
                            {eta}
                          </span>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">Pending</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedOrder(order)}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-lg">
                          <DialogHeader>
                            <DialogTitle>Order {order.id}</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-6 py-4">
                            {/* Status Timeline */}
                            <div className="space-y-3">
                              <h4 className="font-medium text-sm text-muted-foreground">
                                Order Progress
                              </h4>
                              <div className="flex items-center gap-2">
                                {(["confirmed", "processing", "shipped", "in_transit", "delivered"] as OrderStatus[]).map(
                                  (status, index) => {
                                    const isActive =
                                      (["confirmed", "processing", "shipped", "in_transit", "delivered"] as OrderStatus[]).indexOf(
                                        order.status
                                      ) >= index;
                                    const StatusIconStep = statusConfig[status].icon;
                                    return (
                                      <div key={status} className="flex items-center gap-2 flex-1">
                                        <div
                                          className={cn(
                                            "h-8 w-8 rounded-full flex items-center justify-center",
                                            isActive
                                              ? "bg-status-success text-status-success-foreground"
                                              : "bg-muted text-muted-foreground"
                                          )}
                                        >
                                          <StatusIconStep className="h-4 w-4" />
                                        </div>
                                        {index < 4 && (
                                          <div
                                            className={cn(
                                              "h-1 flex-1 rounded",
                                              isActive ? "bg-status-success" : "bg-muted"
                                            )}
                                          />
                                        )}
                                      </div>
                                    );
                                  }
                                )}
                              </div>
                              <div className="flex justify-between text-xs text-muted-foreground">
                                <span>Confirmed</span>
                                <span>Processing</span>
                                <span>Shipped</span>
                                <span>In Transit</span>
                                <span>Delivered</span>
                              </div>
                            </div>

                            {/* Order Details */}
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">Aircraft</p>
                                <p className="font-medium">{order.tailNumber}</p>
                              </div>
                              <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">Operator</p>
                                <p className="font-medium">{order.operator}</p>
                              </div>
                              {order.carrier && (
                                <div className="space-y-1">
                                  <p className="text-sm text-muted-foreground">Carrier</p>
                                  <p className="font-medium">{order.carrier}</p>
                                </div>
                              )}
                              {order.trackingNumber && (
                                <div className="space-y-1">
                                  <p className="text-sm text-muted-foreground">Tracking</p>
                                  <p className="font-mono text-primary">{order.trackingNumber}</p>
                                </div>
                              )}
                            </div>

                            {/* Line Items */}
                            <div className="space-y-2">
                              <h4 className="font-medium text-sm text-muted-foreground">
                                Items
                              </h4>
                              {order.lineItems.map((item, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg"
                                >
                                  <div>
                                    <p className="font-mono text-sm text-primary">
                                      {item.partNumber}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                      {item.description}
                                    </p>
                                  </div>
                                  <Badge variant="outline">Qty: {item.quantity}</Badge>
                                </div>
                              ))}
                            </div>

                            {/* ETA */}
                            {order.estimatedDelivery && order.status !== "delivered" && (
                              <div className="flex items-center justify-between p-4 bg-status-urgent/10 rounded-lg border border-status-urgent/30">
                                <div className="flex items-center gap-2">
                                  <Clock className="h-5 w-5 text-status-urgent" />
                                  <span className="font-medium">Estimated Delivery</span>
                                </div>
                                <span className="font-bold text-lg">
                                  {formatDate(order.estimatedDelivery)}
                                </span>
                              </div>
                            )}

                            {order.status === "delivered" && order.actualDelivery && (
                              <div className="flex items-center justify-between p-4 bg-status-success/10 rounded-lg border border-status-success/30">
                                <div className="flex items-center gap-2">
                                  <CheckCircle2 className="h-5 w-5 text-status-success" />
                                  <span className="font-medium">Delivered</span>
                                </div>
                                <span className="font-bold text-lg">
                                  {formatDate(order.actualDelivery)}
                                </span>
                              </div>
                            )}
                          </div>
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Card>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Truck className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg">No orders found</p>
            <p className="text-sm">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
