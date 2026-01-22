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
  MessageSquare,
  Search,
  Filter,
  Plus,
  Send,
  Clock,
  CheckCircle2,
  XCircle,
  DollarSign,
  MoreHorizontal,
  Eye,
  Edit,
  Copy,
  Trash2,
  TrendingUp,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { useQuoteStore,type Quote } from "../stores/dataStore";
import { EntityDialog } from "../components/modals/EntityDialog";
import { ConfirmDialog } from "../components/modals/ConfirmDialog";
import { ViewDetailsSheet } from "../components/modals/ViewDetailsSheet";
import { toast } from "sonner";

const getStatusBadge = (status: string) => {
  switch (status) {
    case "Draft":
      return (
        <Badge className="gap-1 bg-muted text-muted-foreground border-border">
          <Edit className="h-3 w-3" />
          Draft
        </Badge>
      );
    case "Pending Review":
      return (
        <Badge className="gap-1 bg-warning/10 text-warning border-warning/20">
          <Clock className="h-3 w-3" />
          Pending Review
        </Badge>
      );
    case "Sent":
      return (
        <Badge className="gap-1 bg-primary/10 text-primary border-primary/20">
          <Send className="h-3 w-3" />
          Sent
        </Badge>
      );
    case "Accepted":
      return (
        <Badge className="gap-1 bg-success/10 text-success border-success/20">
          <CheckCircle2 className="h-3 w-3" />
          Accepted
        </Badge>
      );
    case "Rejected":
      return (
        <Badge className="gap-1 bg-destructive/10 text-destructive border-destructive/20">
          <XCircle className="h-3 w-3" />
          Rejected
        </Badge>
      );
    default:
      return null;
  }
};

const quoteFields = [
  { name: "rfqId", label: "RFQ ID", type: "text" as const, required: true },
  { name: "customer", label: "Customer", type: "text" as const, required: true },
  { name: "parts", label: "Number of Parts", type: "number" as const, required: true },
  { name: "totalValue", label: "Total Value ($)", type: "number" as const, required: true },
  { name: "margin", label: "Margin (%)", type: "number" as const, required: true },
  { name: "validUntil", label: "Valid Until", type: "text" as const, required: true },
];

const Quotes = () => {
  const { quotes, addQuote, updateQuote, deleteQuote, duplicateQuote, sendQuote } = useQuoteStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Modal states
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [viewSheetOpen, setViewSheetOpen] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);

  // Filter quotes
  const filteredQuotes = quotes.filter((quote) => {
    const matchesSearch =
      searchQuery === "" ||
      quote.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      quote.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      quote.rfqId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || quote.status.toLowerCase().replace(" ", "-") === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalQuoteValue = quotes.reduce((sum, q) => sum + q.totalValue, 0);
  const acceptedValue = quotes
    .filter((q) => q.status === "Accepted")
    .reduce((sum, q) => sum + q.totalValue, 0);
  const avgMargin =
    quotes.length > 0 ? quotes.reduce((sum, q) => sum + q.margin, 0) / quotes.length : 0;

  const handleAddQuote = (data: Record<string, any>) => {
    addQuote({
      rfqId: data.rfqId,
      customer: data.customer,
      parts: data.parts,
      totalValue: data.totalValue,
      margin: data.margin,
      status: "Draft",
      validUntil: data.validUntil,
      sentAt: null,
    });
    toast.success("Quote created successfully");
  };

  const handleEditQuote = (data: Record<string, any>) => {
    if (selectedQuote) {
      updateQuote(selectedQuote.id, {
        rfqId: data.rfqId,
        customer: data.customer,
        parts: data.parts,
        totalValue: data.totalValue,
        margin: data.margin,
        validUntil: data.validUntil,
      });
      toast.success("Quote updated successfully");
    }
  };

  const handleDeleteQuote = () => {
    if (selectedQuote) {
      deleteQuote(selectedQuote.id);
      toast.success("Quote deleted successfully");
    }
  };

  const handleDuplicate = (quote: Quote) => {
    const newQuote = duplicateQuote(quote.id);
    if (newQuote) {
      toast.success(`Quote duplicated as ${newQuote.id}`);
    }
  };

  const handleSend = (quote: Quote) => {
    sendQuote(quote.id);
    toast.success(`Quote ${quote.id} sent to ${quote.customer}`);
  };

  const handleStatusChange = (quote: Quote, status: Quote["status"]) => {
    updateQuote(quote.id, { status });
    toast.success(`Quote status changed to ${status}`);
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
              <h1 className="text-2xl font-bold text-foreground">Quotes</h1>
              <p className="mt-1 text-muted-foreground">
                Create, manage, and track customer quotes
              </p>
            </div>
            <div className="flex gap-3">
              <Button className="gap-2 bg-primary hover:bg-primary/90" onClick={() => setAddDialogOpen(true)}>
                <Plus className="h-4 w-4" />
                New Quote
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Quotes</p>
                    <p className="text-2xl font-bold text-foreground">
                      {quotes.length}
                    </p>
                  </div>
                  <div className="rounded-lg bg-primary/10 p-2">
                    <MessageSquare className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Pipeline Value</p>
                    <p className="text-2xl font-bold text-foreground">
                      ${(totalQuoteValue / 1000).toFixed(1)}K
                    </p>
                  </div>
                  <div className="rounded-lg bg-accent/10 p-2">
                    <DollarSign className="h-5 w-5 text-accent" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Won Value</p>
                    <p className="text-2xl font-bold text-foreground">
                      ${(acceptedValue / 1000).toFixed(1)}K
                    </p>
                  </div>
                  <div className="rounded-lg bg-success/10 p-2">
                    <CheckCircle2 className="h-5 w-5 text-success" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg. Margin</p>
                    <p className="text-2xl font-bold text-foreground">
                      {avgMargin.toFixed(1)}%
                    </p>
                  </div>
                  <div className="rounded-lg bg-warning/10 p-2">
                    <TrendingUp className="h-5 w-5 text-warning" />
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
                    placeholder="Search quotes, customers..."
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
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="pending-review">Pending Review</SelectItem>
                    <SelectItem value="sent">Sent</SelectItem>
                    <SelectItem value="accepted">Accepted</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="icon" className="border-border">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quotes Table */}
          <Card className="border-border bg-card">
            <CardHeader className="border-b border-border">
              <CardTitle className="text-lg">All Quotes ({filteredQuotes.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-muted-foreground">Quote ID</TableHead>
                    <TableHead className="text-muted-foreground">RFQ</TableHead>
                    <TableHead className="text-muted-foreground">Customer</TableHead>
                    <TableHead className="text-muted-foreground">Parts</TableHead>
                    <TableHead className="text-muted-foreground">Value</TableHead>
                    <TableHead className="text-muted-foreground">Margin</TableHead>
                    <TableHead className="text-muted-foreground">Status</TableHead>
                    <TableHead className="text-muted-foreground">Created</TableHead>
                    <TableHead className="text-muted-foreground">Valid Until</TableHead>
                    <TableHead className="text-muted-foreground">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredQuotes.map((quote) => (
                    <TableRow key={quote.id} className="border-border hover:bg-muted/50">
                      <TableCell className="font-medium text-foreground">
                        {quote.id}
                      </TableCell>
                      <TableCell className="text-primary font-mono text-sm">
                        {quote.rfqId}
                      </TableCell>
                      <TableCell className="text-foreground">{quote.customer}</TableCell>
                      <TableCell className="text-foreground">{quote.parts}</TableCell>
                      <TableCell className="font-medium text-foreground">
                        ${quote.totalValue.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <span
                          className={`font-medium ${
                            quote.margin >= 20
                              ? "text-success"
                              : quote.margin >= 15
                              ? "text-warning"
                              : "text-muted-foreground"
                          }`}
                        >
                          {quote.margin}%
                        </span>
                      </TableCell>
                      <TableCell>{getStatusBadge(quote.status)}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {quote.createdAt}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {quote.validUntil}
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
                                setSelectedQuote(quote);
                                setViewSheetOpen(true);
                              }}
                            >
                              <Eye className="h-4 w-4" />
                              View
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="gap-2"
                              onClick={() => {
                                setSelectedQuote(quote);
                                setEditDialogOpen(true);
                              }}
                            >
                              <Edit className="h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="gap-2"
                              onClick={() => handleDuplicate(quote)}
                            >
                              <Copy className="h-4 w-4" />
                              Duplicate
                            </DropdownMenuItem>
                            {(quote.status === "Draft" || quote.status === "Pending Review") && (
                              <DropdownMenuItem
                                className="gap-2"
                                onClick={() => handleSend(quote)}
                              >
                                <Send className="h-4 w-4" />
                                Send
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuSeparator />
                            {quote.status === "Sent" && (
                              <>
                                <DropdownMenuItem
                                  className="gap-2"
                                  onClick={() => handleStatusChange(quote, "Accepted")}
                                >
                                  <CheckCircle2 className="h-4 w-4 text-success" />
                                  Mark Accepted
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  className="gap-2"
                                  onClick={() => handleStatusChange(quote, "Rejected")}
                                >
                                  <XCircle className="h-4 w-4 text-destructive" />
                                  Mark Rejected
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                              </>
                            )}
                            <DropdownMenuItem
                              className="gap-2 text-destructive"
                              onClick={() => {
                                setSelectedQuote(quote);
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

      {/* Add Quote Dialog */}
      <EntityDialog
        open={addDialogOpen}
        onOpenChange={setAddDialogOpen}
        title="Create New Quote"
        description="Create a new quote for a customer."
        fields={quoteFields}
        onSubmit={handleAddQuote}
        submitLabel="Create Quote"
        mode="add"
      />

      {/* Edit Quote Dialog */}
      <EntityDialog
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        title="Edit Quote"
        description="Update the quote details."
        fields={quoteFields}
        initialData={selectedQuote || undefined}
        onSubmit={handleEditQuote}
        submitLabel="Save Changes"
        mode="edit"
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Quote"
        description={`Are you sure you want to delete ${selectedQuote?.id}? This action cannot be undone.`}
        onConfirm={handleDeleteQuote}
        confirmLabel="Delete"
        variant="destructive"
      />

      {/* View Details Sheet */}
      <ViewDetailsSheet
        open={viewSheetOpen}
        onOpenChange={setViewSheetOpen}
        title={selectedQuote?.id || "Quote Details"}
        description={`Quote for ${selectedQuote?.customer}`}
        fields={[
          { label: "Quote ID", value: selectedQuote?.id || "" },
          { label: "RFQ ID", value: selectedQuote?.rfqId || "" },
          { label: "Customer", value: selectedQuote?.customer || "" },
          { label: "Parts", value: selectedQuote?.parts || 0 },
          { label: "Total Value", value: selectedQuote?.totalValue || 0, type: "currency" },
          { label: "Margin", value: `${selectedQuote?.margin || 0}%` },
          { label: "Status", value: selectedQuote?.status || "", type: "badge" },
          { label: "Created", value: selectedQuote?.createdAt || "" },
          { label: "Valid Until", value: selectedQuote?.validUntil || "" },
          { label: "Sent At", value: selectedQuote?.sentAt || "Not sent" },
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
            {selectedQuote && (selectedQuote.status === "Draft" || selectedQuote.status === "Pending Review") && (
              <Button onClick={() => handleSend(selectedQuote)}>
                <Send className="h-4 w-4 mr-2" />
                Send Quote
              </Button>
            )}
          </>
        }
      />
    </div>
  );
};

export default Quotes;
