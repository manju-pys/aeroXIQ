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
  FileText,
  Search,
  Filter,
  Upload,
  Mail,
  Clock,
  AlertCircle,
  CheckCircle2,
  MessageSquare,
  MoreHorizontal,
  Eye,
  Trash2,
  Edit,
  XCircle,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { useRFQStore,type RFQ } from "../stores/dataStore";
import { EntityDialog } from "../components/modals/EntityDialog";
import { ConfirmDialog } from "../components/modals/ConfirmDialog";
import { ViewDetailsSheet } from "../components/modals/ViewDetailsSheet";
import { BulkUploadDialog } from "../components/modals/BulkUploadDialog";
import { EmailParserDialog } from "../components/modals/EmailParserDialog";
import { toast } from "sonner";

const getStatusIcon = (status: string) => {
  switch (status) {
    case "Pending":
      return <Clock className="h-3.5 w-3.5" />;
    case "Processing":
      return <AlertCircle className="h-3.5 w-3.5" />;
    case "Quoted":
      return <MessageSquare className="h-3.5 w-3.5" />;
    case "Won":
      return <CheckCircle2 className="h-3.5 w-3.5" />;
    case "Lost":
      return <XCircle className="h-3.5 w-3.5" />;
    default:
      return null;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "Pending":
      return "bg-warning/10 text-warning border-warning/20";
    case "Processing":
      return "bg-primary/10 text-primary border-primary/20";
    case "Quoted":
      return "bg-muted text-muted-foreground border-border";
    case "Won":
      return "bg-success/10 text-success border-success/20";
    case "Lost":
      return "bg-destructive/10 text-destructive border-destructive/20";
    default:
      return "bg-muted text-muted-foreground border-border";
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "High":
      return "text-destructive";
    case "Medium":
      return "text-warning";
    case "Low":
      return "text-muted-foreground";
    default:
      return "text-muted-foreground";
  }
};

const rfqFields = [
  { name: "customer", label: "Customer", type: "text" as const, required: true },
  { name: "parts", label: "Part Number", type: "text" as const, required: true },
  { name: "quantity", label: "Quantity", type: "number" as const, required: true },
  {
    name: "priority",
    label: "Priority",
    type: "select" as const,
    options: [
      { value: "High", label: "High" },
      { value: "Medium", label: "Medium" },
      { value: "Low", label: "Low" },
    ],
    required: true,
  },
  {
    name: "source",
    label: "Source",
    type: "select" as const,
    options: [
      { value: "Email", label: "Email" },
      { value: "Portal", label: "Portal" },
      { value: "Bulk Upload", label: "Bulk Upload" },
      { value: "AI Parsed", label: "AI Parsed" },
    ],
    required: true,
  },
  { name: "dueDate", label: "Due Date", type: "text" as const, required: true },
];

const RFQInbox = () => {
  const { rfqs, addRFQ, updateRFQ, deleteRFQ, updateRFQStatus } = useRFQStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  
  // Modal states
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [viewSheetOpen, setViewSheetOpen] = useState(false);
  const [bulkUploadDialogOpen, setBulkUploadDialogOpen] = useState(false);
  const [emailParserDialogOpen, setEmailParserDialogOpen] = useState(false);
  const [selectedRFQ, setSelectedRFQ] = useState<RFQ | null>(null);

  // Filter RFQs
  const filteredRFQs = rfqs.filter((rfq) => {
    const matchesSearch =
      searchQuery === "" ||
      rfq.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rfq.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rfq.parts.some((p) => p.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter === "all" || rfq.status.toLowerCase() === statusFilter;
    const matchesPriority = priorityFilter === "all" || rfq.priority.toLowerCase() === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleAddRFQ = (data: Record<string, any>) => {
    const parts = data.parts.split(",").map((p: string) => p.trim());
    addRFQ({
      customer: data.customer,
      parts,
      quantity: data.quantity,
      priority: data.priority,
      status: "Pending",
      source: data.source,
      dueDate: data.dueDate,
    });
    toast.success("RFQ created successfully");
  };

  const handleEditRFQ = (data: Record<string, any>) => {
    if (selectedRFQ) {
      const parts = typeof data.parts === 'string' ? data.parts.split(",").map((p: string) => p.trim()) : data.parts;
      updateRFQ(selectedRFQ.id, {
        customer: data.customer,
        parts,
        quantity: data.quantity,
        priority: data.priority,
        source: data.source,
        dueDate: data.dueDate,
      });
      toast.success("RFQ updated successfully");
    }
  };

  const handleDeleteRFQ = () => {
    if (selectedRFQ) {
      deleteRFQ(selectedRFQ.id);
      toast.success("RFQ deleted successfully");
    }
  };

  const handleStatusChange = (rfq: RFQ, newStatus: RFQ["status"]) => {
    updateRFQStatus(rfq.id, newStatus);
    toast.success(`RFQ status changed to ${newStatus}`);
  };

  const handleCreateQuote = (rfq: RFQ) => {
    updateRFQStatus(rfq.id, "Processing");
    toast.success("Quote creation started for " + rfq.id);
  };

  const handleBulkUpload = (items: any[]) => {
    items.forEach((item) => {
      const parts = item.parts.split(",").map((p: string) => p.trim());
      addRFQ({
        customer: item.customer,
        parts,
        quantity: Number(item.quantity),
        priority: item.priority,
        status: "Pending",
        source: "Bulk Upload",
        dueDate: item.dueDate,
      });
    });
  };

  const handleEmailParsed = (data: any) => {
    const parts = data.parts.split(",").map((p: string) => p.trim());
    addRFQ({
      customer: data.customer,
      parts,
      quantity: Number(data.quantity),
      priority: data.priority,
      status: "Pending",
      source: "AI Parsed",
      dueDate: data.dueDate,
    });
  };

  const pendingCount = rfqs.filter((r) => r.status === "Pending").length;
  const aiParsedToday = rfqs.filter((r) => r.source === "AI Parsed").length;

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      <main className="pl-64">
        <Header />

        <div className="p-6">
          {/* Page Title */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">RFQ Inbox</h1>
              <p className="mt-1 text-muted-foreground">
                Manage incoming quote requests from all sources
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="gap-2" onClick={() => setEmailParserDialogOpen(true)}>
                <Mail className="h-4 w-4" />
                Parse Emails
              </Button>
              <Button variant="outline" className="gap-2" onClick={() => setBulkUploadDialogOpen(true)}>
                <Upload className="h-4 w-4" />
                Bulk Upload
              </Button>
              <Button className="gap-2 bg-primary hover:bg-primary/90" onClick={() => setAddDialogOpen(true)}>
                <FileText className="h-4 w-4" />
                New RFQ
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total RFQs</p>
                    <p className="text-2xl font-bold text-foreground">{rfqs.length}</p>
                  </div>
                  <div className="rounded-lg bg-primary/10 p-2">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Pending Review</p>
                    <p className="text-2xl font-bold text-foreground">{pendingCount}</p>
                  </div>
                  <div className="rounded-lg bg-warning/10 p-2">
                    <Clock className="h-5 w-5 text-warning" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">AI Parsed Today</p>
                    <p className="text-2xl font-bold text-foreground">{aiParsedToday}</p>
                  </div>
                  <div className="rounded-lg bg-accent/10 p-2">
                    <Mail className="h-5 w-5 text-accent" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Response Rate</p>
                    <p className="text-2xl font-bold text-foreground">94%</p>
                  </div>
                  <div className="rounded-lg bg-success/10 p-2">
                    <CheckCircle2 className="h-5 w-5 text-success" />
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
                    placeholder="Search RFQs, customers, parts..."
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
                    <SelectItem value="quoted">Quoted</SelectItem>
                    <SelectItem value="won">Won</SelectItem>
                    <SelectItem value="lost">Lost</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-[150px] bg-background border-border">
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priority</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="icon" className="border-border">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* RFQ Table */}
          <Card className="border-border bg-card">
            <CardHeader className="border-b border-border">
              <CardTitle className="text-lg">All RFQs ({filteredRFQs.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-muted-foreground">RFQ ID</TableHead>
                    <TableHead className="text-muted-foreground">Customer</TableHead>
                    <TableHead className="text-muted-foreground">Parts</TableHead>
                    <TableHead className="text-muted-foreground">Qty</TableHead>
                    <TableHead className="text-muted-foreground">Priority</TableHead>
                    <TableHead className="text-muted-foreground">Status</TableHead>
                    <TableHead className="text-muted-foreground">Source</TableHead>
                    <TableHead className="text-muted-foreground">Received</TableHead>
                    <TableHead className="text-muted-foreground">Due</TableHead>
                    <TableHead className="text-muted-foreground">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRFQs.map((rfq) => (
                    <TableRow key={rfq.id} className="border-border hover:bg-muted/50">
                      <TableCell className="font-medium text-foreground">
                        {rfq.id}
                      </TableCell>
                      <TableCell className="text-foreground">{rfq.customer}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {rfq.parts.slice(0, 2).map((part) => (
                            <Badge
                              key={part}
                              variant="outline"
                              className="text-xs font-mono border-border"
                            >
                              {part}
                            </Badge>
                          ))}
                          {rfq.parts.length > 2 && (
                            <Badge variant="outline" className="text-xs border-border">
                              +{rfq.parts.length - 2}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-foreground">{rfq.quantity}</TableCell>
                      <TableCell>
                        <span className={`font-medium ${getPriorityColor(rfq.priority)}`}>
                          {rfq.priority}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`gap-1 ${getStatusColor(rfq.status)}`}
                        >
                          {getStatusIcon(rfq.status)}
                          {rfq.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{rfq.source}</TableCell>
                      <TableCell className="text-muted-foreground">{rfq.receivedAt}</TableCell>
                      <TableCell className="text-muted-foreground">{rfq.dueDate}</TableCell>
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
                                setSelectedRFQ(rfq);
                                setViewSheetOpen(true);
                              }}
                            >
                              <Eye className="h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="gap-2"
                              onClick={() => {
                                setSelectedRFQ(rfq);
                                setEditDialogOpen(true);
                              }}
                            >
                              <Edit className="h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="gap-2"
                              onClick={() => handleCreateQuote(rfq)}
                            >
                              <MessageSquare className="h-4 w-4" />
                              Create Quote
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="gap-2"
                              onClick={() => handleStatusChange(rfq, "Won")}
                            >
                              <CheckCircle2 className="h-4 w-4 text-success" />
                              Mark as Won
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="gap-2"
                              onClick={() => handleStatusChange(rfq, "Lost")}
                            >
                              <XCircle className="h-4 w-4 text-destructive" />
                              Mark as Lost
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="gap-2 text-destructive"
                              onClick={() => {
                                setSelectedRFQ(rfq);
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

      {/* Add RFQ Dialog */}
      <EntityDialog
        open={addDialogOpen}
        onOpenChange={setAddDialogOpen}
        title="Create New RFQ"
        description="Add a new request for quote to the system."
        fields={rfqFields}
        onSubmit={handleAddRFQ}
        submitLabel="Create RFQ"
        mode="add"
      />

      {/* Edit RFQ Dialog */}
      <EntityDialog
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        title="Edit RFQ"
        description="Update the RFQ details."
        fields={rfqFields}
        initialData={selectedRFQ ? { ...selectedRFQ, parts: selectedRFQ.parts.join(", ") } : undefined}
        onSubmit={handleEditRFQ}
        submitLabel="Save Changes"
        mode="edit"
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete RFQ"
        description={`Are you sure you want to delete ${selectedRFQ?.id}? This action cannot be undone.`}
        onConfirm={handleDeleteRFQ}
        confirmLabel="Delete"
        variant="destructive"
      />

      {/* View Details Sheet */}
      <ViewDetailsSheet
        open={viewSheetOpen}
        onOpenChange={setViewSheetOpen}
        title={selectedRFQ?.id || "RFQ Details"}
        description={`Request from ${selectedRFQ?.customer}`}
        fields={[
          { label: "Customer", value: selectedRFQ?.customer || "" },
          { label: "Parts", value: selectedRFQ?.parts.join(", ") || "" },
          { label: "Quantity", value: selectedRFQ?.quantity || 0 },
          { label: "Priority", value: selectedRFQ?.priority || "", type: "badge" },
          { label: "Status", value: selectedRFQ?.status || "", type: "badge" },
          { label: "Source", value: selectedRFQ?.source || "" },
          { label: "Received", value: selectedRFQ?.receivedAt || "" },
          { label: "Due Date", value: selectedRFQ?.dueDate || "" },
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
            <Button onClick={() => selectedRFQ && handleCreateQuote(selectedRFQ)}>
              <MessageSquare className="h-4 w-4 mr-2" />
              Create Quote
            </Button>
          </>
        }
      />

      {/* Bulk Upload Dialog */}
      <BulkUploadDialog
        open={bulkUploadDialogOpen}
        onOpenChange={setBulkUploadDialogOpen}
        onUpload={handleBulkUpload}
        entityType="rfq"
      />

      {/* Email Parser Dialog */}
      <EmailParserDialog
        open={emailParserDialogOpen}
        onOpenChange={setEmailParserDialogOpen}
        onParsed={handleEmailParsed}
      />
    </div>
  );
};

export default RFQInbox;
