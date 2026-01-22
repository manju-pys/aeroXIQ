export interface PerformanceMetric {
  id: string;
  label: string;
  value: number;
  change: number;
  unit: string;
}

export interface ChartDataPoint {
  name: string;
  aogRequests: number;
  quotesSubmitted: number;
  ordersCompleted: number;
}

export interface TopPart {
  id: string;
  partNumber: string;
  description: string;
  requestCount: number;
  revenue: number;
}

export const performanceMetrics: PerformanceMetric[] = [
  { id: "1", label: "Response Time", value: 2.4, change: -12, unit: "hrs" },
  { id: "2", label: "Quote Win Rate", value: 68, change: 5, unit: "%" },
  { id: "3", label: "On-Time Delivery", value: 94, change: 2, unit: "%" },
  { id: "4", label: "Customer Satisfaction", value: 4.7, change: 0.3, unit: "/5" },
];

export const weeklyChartData: ChartDataPoint[] = [
  { name: "Mon", aogRequests: 12, quotesSubmitted: 8, ordersCompleted: 5 },
  { name: "Tue", aogRequests: 19, quotesSubmitted: 14, ordersCompleted: 9 },
  { name: "Wed", aogRequests: 15, quotesSubmitted: 11, ordersCompleted: 7 },
  { name: "Thu", aogRequests: 22, quotesSubmitted: 18, ordersCompleted: 12 },
  { name: "Fri", aogRequests: 28, quotesSubmitted: 21, ordersCompleted: 15 },
  { name: "Sat", aogRequests: 8, quotesSubmitted: 6, ordersCompleted: 4 },
  { name: "Sun", aogRequests: 5, quotesSubmitted: 3, ordersCompleted: 2 },
];

export const monthlyChartData: ChartDataPoint[] = [
  { name: "Week 1", aogRequests: 89, quotesSubmitted: 62, ordersCompleted: 45 },
  { name: "Week 2", aogRequests: 102, quotesSubmitted: 78, ordersCompleted: 58 },
  { name: "Week 3", aogRequests: 95, quotesSubmitted: 71, ordersCompleted: 52 },
  { name: "Week 4", aogRequests: 118, quotesSubmitted: 89, ordersCompleted: 67 },
];

export const topRequestedParts: TopPart[] = [
  { id: "1", partNumber: "65C-28732-1", description: "Hydraulic Pump Assembly", requestCount: 24, revenue: 186000 },
  { id: "2", partNumber: "332A-1156-2", description: "Fuel Control Unit", requestCount: 19, revenue: 152000 },
  { id: "3", partNumber: "AV-2847-X1", description: "Avionics Display Unit", requestCount: 17, revenue: 289000 },
  { id: "4", partNumber: "LG-9921-B", description: "Landing Gear Actuator", requestCount: 15, revenue: 127500 },
  { id: "5", partNumber: "ENG-4412-C", description: "Turbine Blade Set", requestCount: 12, revenue: 384000 },
];
