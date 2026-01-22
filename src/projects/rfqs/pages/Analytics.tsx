import { Sidebar } from "../components/layout/Sidebar";
import { Header } from "../components/dashboard/Header";
import { Card,CardContent,CardHeader, CardTitle} from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Select,SelectContent,SelectItem, SelectTrigger,SelectValue} from "../components/ui/select";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Package,
  Users,
  FileText,
  Download,
  Calendar,
  BarChart3,
  PieChart,
  LineChart,
  Target,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const revenueData = [
  { month: "Jul", revenue: 125000, orders: 45 },
  { month: "Aug", revenue: 148000, orders: 52 },
  { month: "Sep", revenue: 132000, orders: 48 },
  { month: "Oct", revenue: 175000, orders: 61 },
  { month: "Nov", revenue: 189000, orders: 67 },
  { month: "Dec", revenue: 165000, orders: 58 },
  { month: "Jan", revenue: 198000, orders: 72 },
];

const categoryData = [
  { name: "Hardware", value: 35, color: "hsl(var(--primary))" },
  { name: "Landing Gear", value: 25, color: "hsl(var(--success))" },
  { name: "Flight Controls", value: 20, color: "hsl(var(--accent))" },
  { name: "Avionics", value: 12, color: "hsl(var(--warning))" },
  { name: "Other", value: 8, color: "hsl(var(--muted-foreground))" },
];

const topCustomersData = [
  { name: "American Airlines", revenue: 320000 },
  { name: "Delta Airlines", revenue: 245000 },
  { name: "United Aviation", revenue: 198000 },
  { name: "FedEx Express", revenue: 125000 },
  { name: "Southwest", revenue: 89000 },
];

const rfqConversionData = [
  { month: "Jul", received: 85, quoted: 72, won: 38 },
  { month: "Aug", received: 92, quoted: 78, won: 45 },
  { month: "Sep", received: 78, quoted: 65, won: 35 },
  { month: "Oct", received: 105, quoted: 89, won: 52 },
  { month: "Nov", received: 118, quoted: 98, won: 58 },
  { month: "Dec", received: 95, quoted: 82, won: 48 },
  { month: "Jan", received: 124, quoted: 108, won: 68 },
];

const Analytics = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      <main className="pl-64">
        <Header />

        <div className="p-6">
          {/* Page Title */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
              <p className="mt-1 text-muted-foreground">
                Track performance metrics and business insights
              </p>
            </div>
            <div className="flex gap-3">
              <Select defaultValue="30d">
                <SelectTrigger className="w-[150px] bg-background border-border">
                  <Calendar className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d">Last 7 days</SelectItem>
                  <SelectItem value="30d">Last 30 days</SelectItem>
                  <SelectItem value="90d">Last 90 days</SelectItem>
                  <SelectItem value="12m">Last 12 months</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Export Report
              </Button>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Revenue</p>
                    <p className="text-2xl font-bold text-foreground">$1.13M</p>
                    <p className="text-xs text-success flex items-center gap-1 mt-1">
                      <TrendingUp className="h-3 w-3" />
                      +12.5% vs last period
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
                    <p className="text-sm text-muted-foreground">Total Orders</p>
                    <p className="text-2xl font-bold text-foreground">403</p>
                    <p className="text-xs text-success flex items-center gap-1 mt-1">
                      <TrendingUp className="h-3 w-3" />
                      +8.2% vs last period
                    </p>
                  </div>
                  <div className="rounded-lg bg-primary/10 p-2">
                    <Package className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Win Rate</p>
                    <p className="text-2xl font-bold text-foreground">68%</p>
                    <p className="text-xs text-success flex items-center gap-1 mt-1">
                      <TrendingUp className="h-3 w-3" />
                      +5% vs last period
                    </p>
                  </div>
                  <div className="rounded-lg bg-accent/10 p-2">
                    <Target className="h-5 w-5 text-accent" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg. Order Value</p>
                    <p className="text-2xl font-bold text-foreground">$2,804</p>
                    <p className="text-xs text-destructive flex items-center gap-1 mt-1">
                      <TrendingDown className="h-3 w-3" />
                      -2.1% vs last period
                    </p>
                  </div>
                  <div className="rounded-lg bg-warning/10 p-2">
                    <BarChart3 className="h-5 w-5 text-warning" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Row 1 */}
          <div className="mb-6 grid gap-6 lg:grid-cols-2">
            {/* Revenue Trend */}
            <Card className="border-border bg-card">
              <CardHeader className="border-b border-border">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <LineChart className="h-5 w-5 text-primary" />
                    Revenue Trend
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                        formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]}
                      />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="hsl(var(--primary))"
                        fillOpacity={1}
                        fill="url(#colorRevenue)"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* RFQ Conversion Funnel */}
            <Card className="border-border bg-card">
              <CardHeader className="border-b border-border">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-accent" />
                    RFQ Conversion
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={rfqConversionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Legend />
                      <Bar dataKey="received" fill="hsl(var(--muted-foreground))" name="Received" />
                      <Bar dataKey="quoted" fill="hsl(var(--primary))" name="Quoted" />
                      <Bar dataKey="won" fill="hsl(var(--success))" name="Won" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Row 2 */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Category Distribution */}
            <Card className="border-border bg-card">
              <CardHeader className="border-b border-border">
                <CardTitle className="text-lg flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-warning" />
                  Sales by Category
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                        formatter={(value: number) => [`${value}%`, "Share"]}
                      />
                      <Legend />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Top Customers */}
            <Card className="border-border bg-card lg:col-span-2">
              <CardHeader className="border-b border-border">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="h-5 w-5 text-success" />
                  Top Customers by Revenue
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-4">
                  {topCustomersData.map((customer, index) => (
                    <div key={customer.name} className="flex items-center gap-4">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-foreground">{customer.name}</span>
                          <span className="font-medium text-foreground">
                            ${(customer.revenue / 1000).toFixed(0)}K
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-muted overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{
                              width: `${(customer.revenue / topCustomersData[0].revenue) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Metrics */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border-border bg-card">
              <CardContent className="p-4 text-center">
                <FileText className="h-8 w-8 mx-auto text-primary mb-2" />
                <p className="text-2xl font-bold text-foreground">697</p>
                <p className="text-sm text-muted-foreground">RFQs Received</p>
              </CardContent>
            </Card>
            <Card className="border-border bg-card">
              <CardContent className="p-4 text-center">
                <Target className="h-8 w-8 mx-auto text-success mb-2" />
                <p className="text-2xl font-bold text-foreground">344</p>
                <p className="text-sm text-muted-foreground">Quotes Won</p>
              </CardContent>
            </Card>
            <Card className="border-border bg-card">
              <CardContent className="p-4 text-center">
                <Users className="h-8 w-8 mx-auto text-accent mb-2" />
                <p className="text-2xl font-bold text-foreground">89</p>
                <p className="text-sm text-muted-foreground">Active Customers</p>
              </CardContent>
            </Card>
            <Card className="border-border bg-card">
              <CardContent className="p-4 text-center">
                <Package className="h-8 w-8 mx-auto text-warning mb-2" />
                <p className="text-2xl font-bold text-foreground">12,847</p>
                <p className="text-sm text-muted-foreground">Parts in Stock</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Analytics;
