import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "../components/layout/AppLayout";
import { AOGRequestCard } from "../components/aog/AOGRequestCard";
import { StatsCard } from "../components/aog/StatsCard";
import { mockAOGRequests,dashboardStats, type AOGPriority } from "../data/mockData";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";

import { Select,SelectContent,SelectItem,SelectTrigger, SelectValue} from "../components/ui/select";
import { Dialog,DialogContent,DialogDescription,DialogHeader,DialogTitle} from "../components/ui/dialog";
import {
  AlertTriangle,
  Clock,
  FileText,
  Truck,
  Search,
  Filter,
  RefreshCw,
  Plane,
  MapPin,
  Package,
  Wrench,
} from "lucide-react";
import { toast } from "sonner";
import { StatusBadge } from "../components/aog/StatusBadge";
import { CountdownTimer } from "../components/aog/CountdownTimer";

export default function AOGDashboard() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedRequest, setSelectedRequest] = useState<typeof mockAOGRequests[0] | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const filteredRequests = mockAOGRequests.filter((request) => {
    const matchesSearch =
      searchQuery === "" ||
      request.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.tailNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.operator.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.partNumber.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPriority =
      priorityFilter === "all" || request.priority === priorityFilter;

    const matchesStatus =
      statusFilter === "all" || request.status === statusFilter;

    return matchesSearch && matchesPriority && matchesStatus;
  });

  // Sort by priority (critical first) then by time on ground
  const sortedRequests = [...filteredRequests].sort((a, b) => {
    const priorityOrder: Record<AOGPriority, number> = { critical: 0, urgent: 1, standard: 2 };
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    return b.timeOnGround - a.timeOnGround;
  });

  const handleAccept = (id: string) => {
    toast.success(`Request ${id} accepted`, {
      description: "Redirecting to quote submission...",
    });
    navigate("/quotes");
  };

  const handleDecline = (id: string) => {
    toast.error(`Request ${id} declined`, {
      description: "The operator will be notified.",
    });
  };

  const handleViewDetails = (id: string) => {
    const request = mockAOGRequests.find((r) => r.id === id);
    if (request) {
      setSelectedRequest(request);
      setDetailsOpen(true);
    }
  };

  const handleRefresh = () => {
    toast.info("Refreshing AOG feed...", {
      description: "Fetching latest requests.",
    });
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">AOG Request Dashboard</h1>
            <p className="text-muted-foreground">
              Real-time aircraft on ground requests requiring parts
            </p>
          </div>
          <Button variant="outline" size="sm" className="text-white" onClick={handleRefresh}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Critical AOGs"
            value={dashboardStats.criticalCount}
            subtitle="Immediate attention required"
            icon={AlertTriangle}
            variant="critical"
          />
          <StatsCard
            title="Pending Quotes"
            value={dashboardStats.pendingQuotes}
            subtitle="Awaiting your response"
            icon={FileText}
            variant="urgent"
          />
          <StatsCard
            title="Orders In Transit"
            value={dashboardStats.ordersInTransit}
            subtitle="Parts en route"
            icon={Truck}
            variant="success"
          />
          <StatsCard
            title="Avg Response Time"
            value={dashboardStats.avgResponseTime}
            subtitle="Your quote turnaround"
            icon={Clock}
            trend={{ value: "12% faster than last week", positive: true }}
          />
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 p-4 bg-card rounded-lg border border-border">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by AOG ID, tail number, operator, or part..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-[140px] text-white">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priority</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
                <SelectItem value="standard">Standard</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[140px] text-white">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="quoted">Quoted</SelectItem>
                <SelectItem value="accepted">Accepted</SelectItem>
                <SelectItem value="shipped">Shipped</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* AOG Requests Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {sortedRequests.map((request) => (
            <AOGRequestCard
              key={request.id}
              request={request}
              onAccept={handleAccept}
              onDecline={handleDecline}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>

        {sortedRequests.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <AlertTriangle className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg">No AOG requests match your filters</p>
            <p className="text-sm">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Details Dialog */}
        <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {selectedRequest?.id}
                {selectedRequest && <StatusBadge priority={selectedRequest.priority} />}
              </DialogTitle>
              <DialogDescription>{selectedRequest?.operator}</DialogDescription>
            </DialogHeader>
            {selectedRequest && (
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Plane className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Aircraft</p>
                      <p className="text-sm font-medium">{selectedRequest.tailNumber}</p>
                      <p className="text-xs text-muted-foreground">{selectedRequest.aircraftType}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Location</p>
                      <p className="text-sm font-medium">{selectedRequest.location}</p>
                      <p className="text-xs text-muted-foreground">{selectedRequest.locationName}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between bg-secondary/50 rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-status-critical" />
                    <span className="text-sm">Time on Ground</span>
                  </div>
                  <CountdownTimer startTime={selectedRequest.createdAt} />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Part Requested</span>
                  </div>
                  <div className="bg-secondary/50 rounded-lg p-3">
                    <p className="text-sm font-mono">{selectedRequest.partNumber}</p>
                    <p className="text-sm text-muted-foreground">{selectedRequest.partDescription}</p>
                    <p className="text-xs text-muted-foreground mt-1">{selectedRequest.ataChapter}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Wrench className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Fault Description</span>
                  </div>
                  <p className="text-sm text-muted-foreground bg-secondary/50 rounded-lg p-3">
                    {selectedRequest.faultDescription}
                  </p>
                  {selectedRequest.melReference && (
                    <p className="text-xs text-muted-foreground">
                      Reference: {selectedRequest.melReference}
                    </p>
                  )}
                </div>
                <div className="flex gap-2 pt-2">
                  <Button
                    className="flex-1 bg-status-success hover:bg-status-success/90"
                    onClick={() => {
                      setDetailsOpen(false);
                      handleAccept(selectedRequest.id);
                    }}
                  >
                    Accept & Quote
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setDetailsOpen(false);
                      handleDecline(selectedRequest.id);
                    }}
                  >
                    Decline
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
}
