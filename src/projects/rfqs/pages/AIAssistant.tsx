import { useState } from "react";
import { Sidebar } from "../components/layout/Sidebar";
import { Header } from "../components/dashboard/Header";
import { Card,CardContent,CardHeader,CardTitle} from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Switch } from "../components/ui/switch";
import { Label } from "../components/ui/label";
import { Progress } from "../components/ui/progress";
import { Table,TableBody,TableCell, TableHead,TableHeader,TableRow} from "../components/ui/table";
import { DropdownMenu,DropdownMenuContent,DropdownMenuItem, DropdownMenuSeparator,DropdownMenuTrigger} from "../components/ui/dropdown-menu";
import { Select,SelectContent,SelectItem,SelectTrigger, SelectValue} from "../components/ui/select";
import { EntityDialog } from "../components/modals/EntityDialog";
import { ConfirmDialog } from "../components/modals/ConfirmDialog";
import { ViewDetailsSheet } from "../components/modals/ViewDetailsSheet";
import { useToast } from "../hooks/use-toast";
import {
  Sparkles,
  Brain,
  Zap,
  Target,
  CheckCircle2,
  Clock,
  AlertTriangle,
  MoreHorizontal,
  Play,
  RefreshCw,
  Eye,
  Pencil,
  Trash2,
  Plus,
  Link2,
  ThumbsUp,
  ThumbsDown,
  Settings2,
  TrendingUp,
  Package,
  Building2,
  FileText,
} from "lucide-react";

interface AIMatch {
  id: string;
  rfqId: string;
  rfqPartNumber: string;
  rfqCustomer: string;
  rfqQuantity: number;
  matchType: "inventory" | "vendor";
  matchedEntityId: string;
  matchedEntityName: string;
  matchedPartNumber: string;
  confidenceScore: number;
  status: "pending" | "approved" | "rejected" | "auto-applied";
  priceMatch: number;
  availableQuantity: number;
  estimatedMargin: number;
  matchedAt: string;
  reason: string;
}

interface MatchRule {
  id: string;
  name: string;
  description: string;
  type: "part-number" | "alternate" | "vendor-preference" | "price-range" | "quantity";
  enabled: boolean;
  priority: number;
  conditions: string;
  createdAt: string;
}

const initialMatches: AIMatch[] = [
  {
    id: "MATCH-001",
    rfqId: "RFQ-2024-001",
    rfqPartNumber: "MS21042-3",
    rfqCustomer: "Delta Airlines",
    rfqQuantity: 500,
    matchType: "inventory",
    matchedEntityId: "INV-001",
    matchedEntityName: "Warehouse A - Bin 42",
    matchedPartNumber: "MS21042-3",
    confidenceScore: 98,
    status: "pending",
    priceMatch: 2.45,
    availableQuantity: 1200,
    estimatedMargin: 32,
    matchedAt: "2024-01-15T10:30:00Z",
    reason: "Exact part number match with sufficient stock",
  },
  {
    id: "MATCH-002",
    rfqId: "RFQ-2024-002",
    rfqPartNumber: "NAS1352N08-6",
    rfqCustomer: "Boeing Commercial",
    rfqQuantity: 200,
    matchType: "vendor",
    matchedEntityId: "VND-003",
    matchedEntityName: "Aerospace Fasteners Inc",
    matchedPartNumber: "NAS1352N08-6",
    confidenceScore: 95,
    status: "approved",
    priceMatch: 1.85,
    availableQuantity: 5000,
    estimatedMargin: 28,
    matchedAt: "2024-01-15T09:15:00Z",
    reason: "Preferred vendor with competitive pricing",
  },
  {
    id: "MATCH-003",
    rfqId: "RFQ-2024-003",
    rfqPartNumber: "AN960-816",
    rfqCustomer: "United MRO",
    rfqQuantity: 1000,
    matchType: "inventory",
    matchedEntityId: "INV-015",
    matchedEntityName: "Warehouse B - Shelf 7",
    matchedPartNumber: "AN960-816L",
    confidenceScore: 87,
    status: "pending",
    priceMatch: 0.42,
    availableQuantity: 800,
    estimatedMargin: 45,
    matchedAt: "2024-01-15T11:45:00Z",
    reason: "Alternate part number match (L suffix variant)",
  },
  {
    id: "MATCH-004",
    rfqId: "RFQ-2024-004",
    rfqPartNumber: "MS35338-43",
    rfqCustomer: "Lufthansa Technik",
    rfqQuantity: 300,
    matchType: "vendor",
    matchedEntityId: "VND-007",
    matchedEntityName: "Global Aviation Parts",
    matchedPartNumber: "MS35338-43",
    confidenceScore: 92,
    status: "auto-applied",
    priceMatch: 3.20,
    availableQuantity: 2500,
    estimatedMargin: 25,
    matchedAt: "2024-01-15T08:00:00Z",
    reason: "Auto-matched based on rule: High confidence + preferred vendor",
  },
  {
    id: "MATCH-005",
    rfqId: "RFQ-2024-005",
    rfqPartNumber: "BAC27GFE3CD",
    rfqCustomer: "Spirit AeroSystems",
    rfqQuantity: 50,
    matchType: "inventory",
    matchedEntityId: "INV-022",
    matchedEntityName: "Warehouse A - Bin 88",
    matchedPartNumber: "BAC27GFE3CD",
    confidenceScore: 75,
    status: "rejected",
    priceMatch: 125.00,
    availableQuantity: 30,
    estimatedMargin: 18,
    matchedAt: "2024-01-14T16:30:00Z",
    reason: "Insufficient quantity - only 30 available vs 50 requested",
  },
  {
    id: "MATCH-006",
    rfqId: "RFQ-2024-006",
    rfqPartNumber: "BACB30NN3K8",
    rfqCustomer: "Embraer",
    rfqQuantity: 150,
    matchType: "vendor",
    matchedEntityId: "VND-012",
    matchedEntityName: "Precision Aerospace Supply",
    matchedPartNumber: "BACB30NN3K8",
    confidenceScore: 89,
    status: "pending",
    priceMatch: 8.75,
    availableQuantity: 400,
    estimatedMargin: 35,
    matchedAt: "2024-01-15T12:00:00Z",
    reason: "Secondary vendor match with good lead time",
  },
];

const initialRules: MatchRule[] = [
  {
    id: "RULE-001",
    name: "Exact Part Number Match",
    description: "Match RFQs with inventory items that have exact part numbers",
    type: "part-number",
    enabled: true,
    priority: 1,
    conditions: "Part number exact match, Confidence >= 95%",
    createdAt: "2024-01-01",
  },
  {
    id: "RULE-002",
    name: "Alternate Part Matching",
    description: "Include approved alternate part numbers in matching",
    type: "alternate",
    enabled: true,
    priority: 2,
    conditions: "Alternate approved, Confidence >= 80%",
    createdAt: "2024-01-01",
  },
  {
    id: "RULE-003",
    name: "Preferred Vendor Priority",
    description: "Prioritize matches from preferred vendors",
    type: "vendor-preference",
    enabled: true,
    priority: 3,
    conditions: "Vendor status = Preferred, Rating >= 4.5",
    createdAt: "2024-01-05",
  },
  {
    id: "RULE-004",
    name: "Price Range Filter",
    description: "Only match if price is within acceptable margin range",
    type: "price-range",
    enabled: true,
    priority: 4,
    conditions: "Margin >= 20%, Price < Customer budget",
    createdAt: "2024-01-10",
  },
  {
    id: "RULE-005",
    name: "Quantity Threshold",
    description: "Match only if available quantity meets minimum requirement",
    type: "quantity",
    enabled: false,
    priority: 5,
    conditions: "Available >= Requested * 0.8",
    createdAt: "2024-01-12",
  },
];

export default function AIAssistant() {
  const { toast } = useToast();
  const [matches, setMatches] = useState<AIMatch[]>(initialMatches);
  const [rules, setRules] = useState<MatchRule[]>(initialRules);
  const [activeTab, setActiveTab] = useState<"matches" | "rules" | "settings">("matches");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [isProcessing, setIsProcessing] = useState(false);
  const [autoMatchEnabled, setAutoMatchEnabled] = useState(true);

  // Dialog states
  const [isRuleDialogOpen, setIsRuleDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isViewSheetOpen, setIsViewSheetOpen] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState<AIMatch | null>(null);
  const [selectedRule, setSelectedRule] = useState<MatchRule | null>(null);
  const [dialogMode, setDialogMode] = useState<"add" | "edit">("add");

  // Stats
  const pendingMatches = matches.filter((m) => m.status === "pending").length;
  const approvedMatches = matches.filter((m) => m.status === "approved" || m.status === "auto-applied").length;
  const avgConfidence = Math.round(matches.reduce((acc, m) => acc + m.confidenceScore, 0) / matches.length);
  const totalMargin = matches.filter((m) => m.status === "approved" || m.status === "auto-applied")
    .reduce((acc, m) => acc + m.estimatedMargin, 0);

  // Filtering
  const filteredMatches = matches.filter((match) => {
    const matchesSearch =
      match.rfqPartNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.rfqCustomer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.matchedEntityName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || match.status === statusFilter;
    const matchesType = typeFilter === "all" || match.matchType === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleApproveMatch = (matchId: string) => {
    setMatches((prev) =>
      prev.map((m) => (m.id === matchId ? { ...m, status: "approved" as const } : m))
    );
    toast({ title: "Match Approved", description: "The match has been approved and will be used for quoting." });
  };

  const handleRejectMatch = (matchId: string) => {
    setMatches((prev) =>
      prev.map((m) => (m.id === matchId ? { ...m, status: "rejected" as const } : m))
    );
    toast({ title: "Match Rejected", description: "The match has been rejected." });
  };

  const handleDeleteMatch = (matchId: string) => {
    setMatches((prev) => prev.filter((m) => m.id !== matchId));
    toast({ title: "Match Deleted", description: "The match has been removed." });
    setIsDeleteDialogOpen(false);
  };

  const handleRunMatching = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const newMatch: AIMatch = {
        id: `MATCH-${String(matches.length + 1).padStart(3, "0")}`,
        rfqId: `RFQ-2024-${String(Math.floor(Math.random() * 100)).padStart(3, "0")}`,
        rfqPartNumber: ["MS24665-302", "AN3-5A", "NAS1149F0363P"][Math.floor(Math.random() * 3)],
        rfqCustomer: ["American Airlines", "FedEx Express", "Southwest Airlines"][Math.floor(Math.random() * 3)],
        rfqQuantity: Math.floor(Math.random() * 500) + 50,
        matchType: Math.random() > 0.5 ? "inventory" : "vendor",
        matchedEntityId: `${Math.random() > 0.5 ? "INV" : "VND"}-${String(Math.floor(Math.random() * 50)).padStart(3, "0")}`,
        matchedEntityName: Math.random() > 0.5 ? "Warehouse C - Bin 15" : "Aviation Supply Co",
        matchedPartNumber: ["MS24665-302", "AN3-5A", "NAS1149F0363P"][Math.floor(Math.random() * 3)],
        confidenceScore: Math.floor(Math.random() * 20) + 80,
        status: "pending",
        priceMatch: parseFloat((Math.random() * 50 + 1).toFixed(2)),
        availableQuantity: Math.floor(Math.random() * 2000) + 100,
        estimatedMargin: Math.floor(Math.random() * 30) + 15,
        matchedAt: new Date().toISOString(),
        reason: "New AI-generated match from scanning RFQ inbox",
      };
      setMatches((prev) => [newMatch, ...prev]);
      setIsProcessing(false);
      toast({ title: "Matching Complete", description: "Found 1 new match from RFQ inbox scan." });
    }, 2000);
  };

  const handleToggleRule = (ruleId: string) => {
    setRules((prev) =>
      prev.map((r) => (r.id === ruleId ? { ...r, enabled: !r.enabled } : r))
    );
  };

  const handleSaveRule = (data: Record<string, string>) => {
    if (dialogMode === "add") {
      const newRule: MatchRule = {
        id: `RULE-${String(rules.length + 1).padStart(3, "0")}`,
        name: data.name,
        description: data.description,
        type: data.type as MatchRule["type"],
        enabled: true,
        priority: rules.length + 1,
        conditions: data.conditions,
        createdAt: new Date().toISOString().split("T")[0],
      };
      setRules((prev) => [...prev, newRule]);
      toast({ title: "Rule Created", description: "New matching rule has been added." });
    } else if (selectedRule) {
      setRules((prev) =>
        prev.map((r) =>
          r.id === selectedRule.id
            ? { ...r, name: data.name, description: data.description, type: data.type as MatchRule["type"], conditions: data.conditions }
            : r
        )
      );
      toast({ title: "Rule Updated", description: "Matching rule has been updated." });
    }
    setIsRuleDialogOpen(false);
  };

  const handleDeleteRule = (ruleId: string) => {
    setRules((prev) => prev.filter((r) => r.id !== ruleId));
    toast({ title: "Rule Deleted", description: "Matching rule has been removed." });
  };

  const getStatusBadge = (status: AIMatch["status"]) => {
    switch (status) {
      case "pending":
        return <Badge variant="outline" className="bg-warning/10 text-warning border-warning/30"><Clock className="h-3 w-3 mr-1" />Pending</Badge>;
      case "approved":
        return <Badge variant="outline" className="bg-success/10 text-success border-success/30"><CheckCircle2 className="h-3 w-3 mr-1" />Approved</Badge>;
      case "rejected":
        return <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/30"><AlertTriangle className="h-3 w-3 mr-1" />Rejected</Badge>;
      case "auto-applied":
        return <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30"><Zap className="h-3 w-3 mr-1" />Auto-Applied</Badge>;
    }
  };

  const getConfidenceBadge = (score: number) => {
    if (score >= 90) return <Badge className="bg-success/20 text-success">{score}%</Badge>;
    if (score >= 75) return <Badge className="bg-warning/20 text-warning">{score}%</Badge>;
    return <Badge className="bg-destructive/20 text-destructive">{score}%</Badge>;
  };

  const ruleFields = [
    { name: "name", label: "Rule Name", type: "text" as const, required: true },
    { name: "description", label: "Description", type: "text" as const, required: true },
    {
      name: "type",
      label: "Rule Type",
      type: "select" as const,
      required: true,
      options: [
        { value: "part-number", label: "Part Number Match" },
        { value: "alternate", label: "Alternate Part" },
        { value: "vendor-preference", label: "Vendor Preference" },
        { value: "price-range", label: "Price Range" },
        { value: "quantity", label: "Quantity Threshold" },
      ],
    },
    { name: "conditions", label: "Conditions", type: "text" as const, required: true },
  ];

  const getMatchDetailsFields = () => {
    if (!selectedMatch) return [];
    return [
      { label: "Match ID", value: selectedMatch.id },
      { label: "RFQ ID", value: selectedMatch.rfqId },
      { label: "RFQ Part Number", value: selectedMatch.rfqPartNumber },
      { label: "Customer", value: selectedMatch.rfqCustomer },
      { label: "Requested Quantity", value: selectedMatch.rfqQuantity },
      { label: "Match Type", value: selectedMatch.matchType === "inventory" ? "Inventory" : "Vendor" },
      { label: "Matched Entity", value: selectedMatch.matchedEntityName },
      { label: "Matched Part Number", value: selectedMatch.matchedPartNumber },
      { label: "Confidence Score", value: `${selectedMatch.confidenceScore}%` },
      { label: "Status", value: selectedMatch.status },
      { label: "Unit Price", value: `$${selectedMatch.priceMatch.toFixed(2)}`, type: "currency" as const },
      { label: "Available Quantity", value: selectedMatch.availableQuantity },
      { label: "Estimated Margin", value: `${selectedMatch.estimatedMargin}%` },
      { label: "Match Reason", value: selectedMatch.reason },
      { label: "Matched At", value: new Date(selectedMatch.matchedAt).toLocaleString() },
    ];
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 ml-64">
        <Header />
        <main className="p-6">
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent glow-primary">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">AI Assistant</h1>
                <p className="text-muted-foreground">Automated RFQ matching and intelligent suggestions</p>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid gap-4 md:grid-cols-4 mb-6">
            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Pending Matches</p>
                    <p className="text-2xl font-bold text-foreground">{pendingMatches}</p>
                  </div>
                  <div className="h-10 w-10 rounded-lg bg-warning/10 flex items-center justify-center">
                    <Clock className="h-5 w-5 text-warning" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Approved Matches</p>
                    <p className="text-2xl font-bold text-foreground">{approvedMatches}</p>
                  </div>
                  <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
                    <CheckCircle2 className="h-5 w-5 text-success" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg. Confidence</p>
                    <p className="text-2xl font-bold text-foreground">{avgConfidence}%</p>
                  </div>
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Target className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Est. Margin (Approved)</p>
                    <p className="text-2xl font-bold text-foreground">{totalMargin}%</p>
                  </div>
                  <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-accent" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Auto-Match Control */}
          <Card className="glass-card mb-6">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-accent/20">
                    <Brain className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">AI Auto-Matching Engine</h3>
                    <p className="text-sm text-muted-foreground">
                      {autoMatchEnabled
                        ? "Automatically matching incoming RFQs with inventory and vendors"
                        : "Auto-matching is paused"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={autoMatchEnabled}
                      onCheckedChange={setAutoMatchEnabled}
                    />
                    <Label className="text-sm">{autoMatchEnabled ? "Enabled" : "Disabled"}</Label>
                  </div>
                  <Button
                    onClick={handleRunMatching}
                    disabled={isProcessing}
                    className="gap-2"
                  >
                    {isProcessing ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" />
                        Run Now
                      </>
                    )}
                  </Button>
                </div>
              </div>
              {isProcessing && (
                <div className="mt-4">
                  <Progress value={66} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">Scanning RFQ inbox and matching against inventory...</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tabs */}
          <div className="flex gap-2 mb-4">
            <Button
              variant={activeTab === "matches" ? "default" : "outline"}
              onClick={() => setActiveTab("matches")}
              className="gap-2"
            >
              <Link2 className="h-4 w-4" />
              Matches ({matches.length})
            </Button>
            <Button
              variant={activeTab === "rules" ? "default" : "outline"}
              onClick={() => setActiveTab("rules")}
              className="gap-2"
            >
              <Settings2 className="h-4 w-4" />
              Rules ({rules.length})
            </Button>
          </div>

          {/* Matches Tab */}
          {activeTab === "matches" && (
            <Card className="glass-card">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle>AI-Generated Matches</CardTitle>
                  <div className="flex items-center gap-3">
                    <Input
                      placeholder="Search matches..."
                      className="w-64"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-36">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="approved">Approved</SelectItem>
                        <SelectItem value="rejected">Rejected</SelectItem>
                        <SelectItem value="auto-applied">Auto-Applied</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={typeFilter} onValueChange={setTypeFilter}>
                      <SelectTrigger className="w-36">
                        <SelectValue placeholder="Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="inventory">Inventory</SelectItem>
                        <SelectItem value="vendor">Vendor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>RFQ / Customer</TableHead>
                      <TableHead>Part Number</TableHead>
                      <TableHead>Match Source</TableHead>
                      <TableHead>Confidence</TableHead>
                      <TableHead>Price / Margin</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredMatches.map((match) => (
                      <TableRow key={match.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium text-foreground">{match.rfqId}</p>
                            <p className="text-sm text-muted-foreground">{match.rfqCustomer}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-mono text-sm">{match.rfqPartNumber}</p>
                            <p className="text-xs text-muted-foreground">Qty: {match.rfqQuantity}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {match.matchType === "inventory" ? (
                              <Package className="h-4 w-4 text-primary" />
                            ) : (
                              <Building2 className="h-4 w-4 text-accent" />
                            )}
                            <div>
                              <p className="text-sm">{match.matchedEntityName}</p>
                              <p className="text-xs text-muted-foreground font-mono">{match.matchedPartNumber}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{getConfidenceBadge(match.confidenceScore)}</TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">${match.priceMatch.toFixed(2)}</p>
                            <p className="text-xs text-success">{match.estimatedMargin}% margin</p>
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(match.status)}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            {match.status === "pending" && (
                              <>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-success hover:text-success hover:bg-success/10"
                                  onClick={() => handleApproveMatch(match.id)}
                                >
                                  <ThumbsUp className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                                  onClick={() => handleRejectMatch(match.id)}
                                >
                                  <ThumbsDown className="h-4 w-4" />
                                </Button>
                              </>
                            )}
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="bg-popover border-border">
                                <DropdownMenuItem
                                  onClick={() => {
                                    setSelectedMatch(match);
                                    setIsViewSheetOpen(true);
                                  }}
                                >
                                  <Eye className="h-4 w-4 mr-2" />
                                  View Details
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={() => {
                                    toast({ title: "Quote Created", description: `Quote generated from match ${match.id}` });
                                  }}
                                >
                                  <FileText className="h-4 w-4 mr-2" />
                                  Create Quote
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  className="text-destructive"
                                  onClick={() => {
                                    setSelectedMatch(match);
                                    setIsDeleteDialogOpen(true);
                                  }}
                                >
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Delete Match
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}

          {/* Rules Tab */}
          {activeTab === "rules" && (
            <Card className="glass-card">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle>Matching Rules</CardTitle>
                  <Button
                    onClick={() => {
                      setDialogMode("add");
                      setSelectedRule(null);
                      setIsRuleDialogOpen(true);
                    }}
                    className="gap-2"
                  >
                    <Plus className="h-4 w-4" />
                    Add Rule
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Priority</TableHead>
                      <TableHead>Rule Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Conditions</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rules.map((rule) => (
                      <TableRow key={rule.id}>
                        <TableCell>
                          <Badge variant="outline">#{rule.priority}</Badge>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium text-foreground">{rule.name}</p>
                            <p className="text-sm text-muted-foreground">{rule.description}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{rule.type}</Badge>
                        </TableCell>
                        <TableCell>
                          <p className="text-sm text-muted-foreground max-w-xs truncate">{rule.conditions}</p>
                        </TableCell>
                        <TableCell>
                          <Switch
                            checked={rule.enabled}
                            onCheckedChange={() => handleToggleRule(rule.id)}
                          />
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="bg-popover border-border">
                              <DropdownMenuItem
                                onClick={() => {
                                  setDialogMode("edit");
                                  setSelectedRule(rule);
                                  setIsRuleDialogOpen(true);
                                }}
                              >
                                <Pencil className="h-4 w-4 mr-2" />
                                Edit Rule
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                className="text-destructive"
                                onClick={() => handleDeleteRule(rule.id)}
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete Rule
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
          )}
        </main>
      </div>

      {/* Rule Dialog */}
      <EntityDialog
        open={isRuleDialogOpen}
        onOpenChange={setIsRuleDialogOpen}
        onSubmit={handleSaveRule}
        title={dialogMode === "add" ? "Add Matching Rule" : "Edit Matching Rule"}
        fields={ruleFields}
        initialData={
          selectedRule
            ? {
                name: selectedRule.name,
                description: selectedRule.description,
                type: selectedRule.type,
                conditions: selectedRule.conditions,
              }
            : undefined
        }
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={() => selectedMatch && handleDeleteMatch(selectedMatch.id)}
        title="Delete Match"
        description="Are you sure you want to delete this match? This action cannot be undone."
        variant="destructive"
      />

      {/* View Match Details */}
      <ViewDetailsSheet
        open={isViewSheetOpen}
        onOpenChange={setIsViewSheetOpen}
        title="Match Details"
        fields={getMatchDetailsFields()}
      />
    </div>
  );
}
