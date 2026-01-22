import { useState } from "react";
import { AppLayout } from "../components/layout/AppLayout";
import { Card,CardContent,CardDescription, CardHeader,CardTitle} from "../components/ui/card";
import { Tabs,TabsContent,TabsList,TabsTrigger} from "../components/ui/tabs";
import { Select,SelectContent,SelectItem,SelectTrigger,SelectValue } from "../components/ui/select";
import { Table,TableBody,TableCell,TableHead,TableHeader,TableRow } from "../components/ui/table";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "../components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line, ResponsiveContainer } from "recharts";
import { TrendingUp, TrendingDown, Clock, Award, Truck, Star, Download, RefreshCw, Import } from "lucide-react";
import { Button } from "../components/ui/button";
import { toast } from "../hooks/use-toast";
import { performanceMetrics, weeklyChartData,monthlyChartData,topRequestedParts} from "../data/analyticsData";

const chartConfig = {
  aogRequests: { label: "AOG Requests", color: "hsl(var(--chart-1))" },
  quotesSubmitted: { label: "Quotes Submitted", color: "hsl(var(--chart-2))" },
  ordersCompleted: { label: "Orders Completed", color: "hsl(var(--chart-3))" },
};

const Analytics = () => {
  const [timeRange, setTimeRange] = useState<"weekly" | "monthly">("weekly");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const chartData = timeRange === "weekly" ? weeklyChartData : monthlyChartData;

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      toast({
        title: "Data Refreshed",
        description: "Analytics data has been updated.",
      });
    }, 1000);
  };

  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Your analytics report is being generated and will download shortly.",
    });
  };

  const getMetricIcon = (label: string) => {
    switch (label) {
      case "Response Time": return Clock;
      case "Quote Win Rate": return Award;
      case "On-Time Delivery": return Truck;
      case "Customer Satisfaction": return Star;
      default: return TrendingUp;
    }
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
            <p className="text-muted-foreground">Performance metrics and business insights</p>
          </div>
          <div className="flex items-center gap-3 text-white">
            <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
              <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {performanceMetrics.map((metric) => {
            const Icon = getMetricIcon(metric.label);
            const isPositive = metric.change > 0;
            return (
              <Card key={metric.id} className="bg-card border-border">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className={`flex items-center gap-1 text-sm ${isPositive ? "text-status-delivered" : "text-status-critical"}`}>
                      {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                      {Math.abs(metric.change)}{metric.unit === "%" ? "%" : ""}
                    </div>
                  </div>
                  <div className="mt-3">
                    <p className="text-2xl font-bold text-foreground">
                      {metric.value}{metric.unit}
                    </p>
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Activity Chart */}
          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Activity Overview</CardTitle>
                <CardDescription>Requests, quotes, and orders over time</CardDescription>
              </div>
              <Select value={timeRange} onValueChange={(v) => setTimeRange(v as "weekly" | "monthly")}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px]">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="aogRequests" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="quotesSubmitted" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="ordersCompleted" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Trend Chart */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Response Time Trend</CardTitle>
              <CardDescription>Average response time to AOG requests</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px]">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line 
                    type="monotone" 
                    dataKey="aogRequests" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--primary))" }}
                  />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Top Requested Parts */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Top Requested Parts</CardTitle>
            <CardDescription>Most frequently requested parts this month</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Part Number</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right">Requests</TableHead>
                  <TableHead className="text-right">Revenue</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topRequestedParts.map((part) => (
                  <TableRow key={part.id}>
                    <TableCell className="font-mono font-medium">{part.partNumber}</TableCell>
                    <TableCell>{part.description}</TableCell>
                    <TableCell className="text-right">{part.requestCount}</TableCell>
                    <TableCell className="text-right font-medium text-status-delivered">
                      ${part.revenue.toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Analytics;
