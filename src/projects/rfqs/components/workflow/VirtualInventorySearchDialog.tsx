import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Checkbox } from "../ui/checkbox";
import { Progress } from "../ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  Globe,
  Search,
  Star,
  Clock,
  Check,
  Send,
} from "lucide-react";
import { useVirtualInventoryStore,type VirtualInventoryResult } from "../../stores/dataStore";
import { toast } from "sonner";

interface VirtualInventorySearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  rfqId: string;
  parts: string[];
  onShortlistVendors: (results: VirtualInventoryResult[]) => void;
}

const platforms = [
  "ILSmart", "PartsBase", "Locatory", "StockMarket.aero", 
  "ePlaneAI", "AeroXchange", "NAPA", "AVSpares", "Trade-A-Plane"
];

export function VirtualInventorySearchDialog({
  open,
  onOpenChange,
  rfqId,
  parts,
  onShortlistVendors,
}: VirtualInventorySearchDialogProps) {
  const { results, addResult, selectResult, getResultsByRFQ } = useVirtualInventoryStore();
  const [searching, setSearching] = useState(false);
  const [searchProgress, setSearchProgress] = useState(0);
  const [searchComplete, setSearchComplete] = useState(false);
  
  const existingResults = getResultsByRFQ(rfqId);
  const displayResults = searchComplete ? existingResults.concat(
    results.filter(r => r.rfqId === rfqId && !existingResults.find(e => e.id === r.id))
  ) : existingResults;

  const handleSearch = () => {
    setSearching(true);
    setSearchProgress(0);
    
    // Simulate searching each platform
    let progress = 0;
    const interval = setInterval(() => {
      progress += 100 / platforms.length;
      setSearchProgress(Math.min(progress, 100));
      
      if (progress >= 100) {
        clearInterval(interval);
        // Add simulated results
        parts.forEach((partNumber) => {
          const numResults = Math.floor(Math.random() * 3) + 1;
          for (let i = 0; i < numResults; i++) {
            const platform = platforms[Math.floor(Math.random() * platforms.length)] as VirtualInventoryResult['platform'];
            addResult({
              rfqId,
              platform,
              partNumber,
              vendorName: `${platform} Vendor ${i + 1}`,
              quantity: Math.floor(Math.random() * 50) + 5,
              unitPrice: Math.random() * 1000 + 500,
              condition: ["New", "Serviceable", "Overhauled"][Math.floor(Math.random() * 3)],
              leadTime: `${Math.floor(Math.random() * 14) + 3} days`,
              confidenceScore: Math.floor(Math.random() * 30) + 70,
            });
          }
        });
        setSearching(false);
        setSearchComplete(true);
        toast.success(`Found results from ${platforms.length} platforms`);
      }
    }, 300);
  };

  const handleSelectResult = (id: string, selected: boolean) => {
    selectResult(id, selected);
  };

  const selectedResults = displayResults.filter(r => r.selected);

  const handleShortlist = () => {
    if (selectedResults.length === 0) {
      toast.error("Please select at least one vendor");
      return;
    }
    onShortlistVendors(selectedResults);
    toast.success(`${selectedResults.length} vendor(s) shortlisted`);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-primary" />
            Virtual Inventory Search - {rfqId}
          </DialogTitle>
          <DialogDescription>
            Search external marketplaces for parts availability
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Platforms Grid */}
          <div className="rounded-lg border border-border p-4">
            <h4 className="mb-3 text-sm font-medium text-foreground">Platforms to Search</h4>
            <div className="flex flex-wrap gap-2">
              {platforms.map((platform) => (
                <Badge 
                  key={platform} 
                  variant="outline"
                  className={searching ? "bg-primary/10 animate-pulse" : ""}
                >
                  {platform}
                </Badge>
              ))}
            </div>
          </div>

          {/* Search Button or Progress */}
          {!searchComplete && (
            <div className="space-y-2">
              {searching && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Searching platforms...</span>
                    <span className="font-medium">{Math.round(searchProgress)}%</span>
                  </div>
                  <Progress value={searchProgress} className="h-2" />
                </div>
              )}
              <Button 
                onClick={handleSearch} 
                disabled={searching}
                className="w-full gap-2"
              >
                <Search className="h-4 w-4" />
                {searching ? "Searching..." : "Search All Platforms"}
              </Button>
            </div>
          )}

          {/* Results Table */}
          {displayResults.length > 0 && (
            <div className="rounded-lg border border-border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">Select</TableHead>
                    <TableHead>Platform</TableHead>
                    <TableHead>Part Number</TableHead>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Qty</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Lead Time</TableHead>
                    <TableHead>Score</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {displayResults.map((result) => (
                    <TableRow key={result.id}>
                      <TableCell>
                        <Checkbox
                          checked={result.selected}
                          onCheckedChange={(checked) => 
                            handleSelectResult(result.id, checked as boolean)
                          }
                        />
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="text-xs">
                          {result.platform}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {result.partNumber}
                      </TableCell>
                      <TableCell>{result.vendorName}</TableCell>
                      <TableCell>{result.quantity}</TableCell>
                      <TableCell className="font-medium">
                        ${result.unitPrice.toFixed(2)}
                      </TableCell>
                      <TableCell className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        {result.leadTime}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Star className={`h-4 w-4 ${
                            result.confidenceScore >= 85 ? "text-success" :
                            result.confidenceScore >= 70 ? "text-warning" :
                            "text-destructive"
                          }`} />
                          <span className="font-medium">{result.confidenceScore}</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          {/* No Results Message */}
          {searchComplete && displayResults.length === 0 && (
            <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-4 text-center">
              <p className="text-destructive font-medium">No vendors found</p>
              <p className="text-sm text-muted-foreground mt-1">
                Consider notifying sales or contacting the customer directly.
              </p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          {selectedResults.length > 0 && (
            <Button onClick={handleShortlist} className="gap-2">
              <Send className="h-4 w-4" />
              Shortlist {selectedResults.length} Vendor(s)
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
