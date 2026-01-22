import { useState, useCallback } from 'react';

// Types
export interface RFQ {
  id: string;
  customer: string;
  parts: string[];
  quantity: number;
  priority: "High" | "Medium" | "Low";
  status: "Pending" | "Processing" | "Quoted" | "Won" | "Lost";
  source: "Email" | "Portal" | "Bulk Upload" | "AI Parsed";
  receivedAt: string;
  dueDate: string;
}

export interface InventoryItem {
  partNumber: string;
  description: string;
  category: string;
  condition: "New" | "Serviceable" | "Overhauled";
  quantity: number;
  minStock: number;
  location: string;
  unitPrice: number;
  totalValue: number;
  status: "in-stock" | "low-stock" | "critical" | "out-of-stock";
}

export interface Quote {
  id: string;
  rfqId: string;
  customer: string;
  parts: number;
  totalValue: number;
  margin: number;
  status: "Draft" | "Pending Review" | "Sent" | "Accepted" | "Rejected";
  createdAt: string;
  validUntil: string;
  sentAt: string | null;
}

export interface Order {
  id: string;
  quoteId: string;
  customer: string;
  parts: number;
  totalValue: number;
  status: "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
  paymentStatus: "Paid" | "Awaiting" | "Partial" | "Refunded";
  createdAt: string;
  expectedShip: string;
}

export interface Vendor {
  id: string;
  name: string;
  contact: string;
  email: string;
  phone: string;
  location: string;
  category: string;
  rating: number;
  onTimeDelivery: number;
  responseTime: string;
  totalOrders: number;
  status: "Preferred" | "Active" | "Under Review" | "Inactive";
}

export interface Customer {
  id: string;
  name: string;
  contact: string;
  email: string;
  phone: string;
  location: string;
  type: "Major Airline" | "MRO" | "Cargo" | "Regional" | "Private";
  totalOrders: number;
  totalSpend: number;
  avgOrderValue: number;
  lastOrder: string;
  status: "VIP" | "Active" | "Inactive";
}

// Initial Data
const initialRFQs: RFQ[] = [
  {
    id: "RFQ-2024-001",
    customer: "Delta Airlines",
    parts: ["5951680-3", "AN960-516"],
    quantity: 4,
    priority: "High",
    status: "Pending",
    source: "Email",
    receivedAt: "2 hours ago",
    dueDate: "Jan 20, 2026",
  },
  {
    id: "RFQ-2024-002",
    customer: "United Aviation",
    parts: ["MS21042-3"],
    quantity: 250,
    priority: "Medium",
    status: "Processing",
    source: "Portal",
    receivedAt: "5 hours ago",
    dueDate: "Jan 22, 2026",
  },
  {
    id: "RFQ-2024-003",
    customer: "Southwest Maintenance",
    parts: ["AN960-516", "NAS1352N3-8"],
    quantity: 1000,
    priority: "Low",
    status: "Quoted",
    source: "Bulk Upload",
    receivedAt: "1 day ago",
    dueDate: "Jan 25, 2026",
  },
  {
    id: "RFQ-2024-004",
    customer: "FedEx Express",
    parts: ["NAS1352N3-8"],
    quantity: 500,
    priority: "Medium",
    status: "Won",
    source: "Email",
    receivedAt: "2 days ago",
    dueDate: "Jan 18, 2026",
  },
  {
    id: "RFQ-2024-005",
    customer: "American Airlines",
    parts: ["69-37523-1"],
    quantity: 2,
    priority: "High",
    status: "Pending",
    source: "Portal",
    receivedAt: "3 hours ago",
    dueDate: "Jan 21, 2026",
  },
];

const initialInventory: InventoryItem[] = [
  {
    partNumber: "5951680-3",
    description: "Bearing Assembly - Main Landing Gear",
    category: "Landing Gear",
    condition: "New",
    quantity: 45,
    minStock: 20,
    location: "WH-A-12",
    unitPrice: 2450.0,
    totalValue: 110250.0,
    status: "in-stock",
  },
  {
    partNumber: "MS21042-3",
    description: "Bolt, Hex Head - Titanium",
    category: "Hardware",
    condition: "New",
    quantity: 1250,
    minStock: 500,
    location: "WH-B-05",
    unitPrice: 12.5,
    totalValue: 15625.0,
    status: "in-stock",
  },
  {
    partNumber: "AN960-516",
    description: "Washer, Flat - Stainless Steel",
    category: "Hardware",
    condition: "New",
    quantity: 3500,
    minStock: 1000,
    location: "WH-B-03",
    unitPrice: 0.85,
    totalValue: 2975.0,
    status: "in-stock",
  },
  {
    partNumber: "NAS1352N3-8",
    description: "Screw, Pan Head - Cadmium Plated",
    category: "Hardware",
    condition: "Serviceable",
    quantity: 180,
    minStock: 200,
    location: "WH-C-01",
    unitPrice: 8.75,
    totalValue: 1575.0,
    status: "low-stock",
  },
  {
    partNumber: "69-37523-1",
    description: "Actuator - Flap Control",
    category: "Flight Controls",
    condition: "Overhauled",
    quantity: 3,
    minStock: 5,
    location: "WH-A-08",
    unitPrice: 18500.0,
    totalValue: 55500.0,
    status: "critical",
  },
];

const initialQuotes: Quote[] = [
  {
    id: "Q-2024-001",
    rfqId: "RFQ-2024-001",
    customer: "Delta Airlines",
    parts: 2,
    totalValue: 12500.0,
    margin: 18.5,
    status: "Draft",
    createdAt: "Jan 18, 2026",
    validUntil: "Feb 18, 2026",
    sentAt: null,
  },
  {
    id: "Q-2024-002",
    rfqId: "RFQ-2024-002",
    customer: "United Aviation",
    parts: 1,
    totalValue: 3125.0,
    margin: 22.0,
    status: "Sent",
    createdAt: "Jan 17, 2026",
    validUntil: "Feb 17, 2026",
    sentAt: "Jan 17, 2026",
  },
  {
    id: "Q-2024-003",
    rfqId: "RFQ-2024-003",
    customer: "Southwest Maintenance",
    parts: 3,
    totalValue: 8750.0,
    margin: 15.0,
    status: "Accepted",
    createdAt: "Jan 15, 2026",
    validUntil: "Feb 15, 2026",
    sentAt: "Jan 15, 2026",
  },
  {
    id: "Q-2024-004",
    rfqId: "RFQ-2024-004",
    customer: "FedEx Express",
    parts: 1,
    totalValue: 4375.0,
    margin: 20.0,
    status: "Accepted",
    createdAt: "Jan 14, 2026",
    validUntil: "Feb 14, 2026",
    sentAt: "Jan 14, 2026",
  },
];

const initialOrders: Order[] = [
  {
    id: "PO-2024-001",
    quoteId: "Q-2024-003",
    customer: "Southwest Maintenance",
    parts: 3,
    totalValue: 8750.0,
    status: "Processing",
    paymentStatus: "Paid",
    createdAt: "Jan 16, 2026",
    expectedShip: "Jan 22, 2026",
  },
  {
    id: "PO-2024-002",
    quoteId: "Q-2024-004",
    customer: "FedEx Express",
    parts: 1,
    totalValue: 4375.0,
    status: "Shipped",
    paymentStatus: "Paid",
    createdAt: "Jan 15, 2026",
    expectedShip: "Jan 18, 2026",
  },
  {
    id: "PO-2024-003",
    quoteId: "Q-2024-007",
    customer: "British Airways",
    parts: 2,
    totalValue: 15200.0,
    status: "Delivered",
    paymentStatus: "Paid",
    createdAt: "Jan 10, 2026",
    expectedShip: "Jan 14, 2026",
  },
];

const initialVendors: Vendor[] = [
  {
    id: "VND-001",
    name: "Aerospace Components Inc.",
    contact: "John Smith",
    email: "john@aerocomp.com",
    phone: "+1 555-0123",
    location: "Los Angeles, CA",
    category: "Hardware",
    rating: 4.8,
    onTimeDelivery: 96,
    responseTime: "2h",
    totalOrders: 245,
    status: "Active",
  },
  {
    id: "VND-002",
    name: "Global Aviation Parts",
    contact: "Sarah Johnson",
    email: "sarah@globalaviation.com",
    phone: "+1 555-0456",
    location: "Miami, FL",
    category: "Landing Gear",
    rating: 4.5,
    onTimeDelivery: 92,
    responseTime: "4h",
    totalOrders: 189,
    status: "Active",
  },
  {
    id: "VND-003",
    name: "Pacific Aerospace Supply",
    contact: "Mike Chen",
    email: "mike@pacificaero.com",
    phone: "+1 555-0789",
    location: "Seattle, WA",
    category: "Flight Controls",
    rating: 4.9,
    onTimeDelivery: 98,
    responseTime: "1h",
    totalOrders: 312,
    status: "Preferred",
  },
];

const initialCustomers: Customer[] = [
  {
    id: "CUS-001",
    name: "Delta Airlines",
    contact: "Michael Thompson",
    email: "michael.t@delta.com",
    phone: "+1 555-1001",
    location: "Atlanta, GA",
    type: "Major Airline",
    totalOrders: 156,
    totalSpend: 2450000,
    avgOrderValue: 15705,
    lastOrder: "Jan 18, 2026",
    status: "Active",
  },
  {
    id: "CUS-002",
    name: "United Aviation",
    contact: "Jennifer Lee",
    email: "j.lee@united.com",
    phone: "+1 555-1002",
    location: "Chicago, IL",
    type: "Major Airline",
    totalOrders: 142,
    totalSpend: 1980000,
    avgOrderValue: 13944,
    lastOrder: "Jan 17, 2026",
    status: "Active",
  },
  {
    id: "CUS-003",
    name: "American Airlines",
    contact: "David Martinez",
    email: "d.martinez@aa.com",
    phone: "+1 555-1005",
    location: "Fort Worth, TX",
    type: "Major Airline",
    totalOrders: 178,
    totalSpend: 3200000,
    avgOrderValue: 17978,
    lastOrder: "Jan 19, 2026",
    status: "VIP",
  },
];

// Helper to generate IDs
const generateId = (prefix: string, items: { id: string }[]) => {
  const numbers = items.map(item => parseInt(item.id.split('-').pop() || '0'));
  const maxNum = Math.max(0, ...numbers);
  return `${prefix}-${String(maxNum + 1).padStart(3, '0')}`;
};

// Custom hooks for each entity
export function useRFQStore() {
  const [rfqs, setRFQs] = useState<RFQ[]>(initialRFQs);

  const addRFQ = useCallback((rfq: Omit<RFQ, 'id' | 'receivedAt'>) => {
    const newRFQ: RFQ = {
      ...rfq,
      id: generateId('RFQ-2024', rfqs),
      receivedAt: 'Just now',
    };
    setRFQs(prev => [newRFQ, ...prev]);
    return newRFQ;
  }, [rfqs]);

  const updateRFQ = useCallback((id: string, updates: Partial<RFQ>) => {
    setRFQs(prev => prev.map(rfq => rfq.id === id ? { ...rfq, ...updates } : rfq));
  }, []);

  const deleteRFQ = useCallback((id: string) => {
    setRFQs(prev => prev.filter(rfq => rfq.id !== id));
  }, []);

  const updateRFQStatus = useCallback((id: string, status: RFQ['status']) => {
    updateRFQ(id, { status });
  }, [updateRFQ]);

  return { rfqs, addRFQ, updateRFQ, deleteRFQ, updateRFQStatus };
}

export function useInventoryStore() {
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);

  const calculateStatus = (quantity: number, minStock: number): InventoryItem['status'] => {
    if (quantity === 0) return 'out-of-stock';
    if (quantity < minStock * 0.5) return 'critical';
    if (quantity < minStock) return 'low-stock';
    return 'in-stock';
  };

  const addInventoryItem = useCallback((item: Omit<InventoryItem, 'totalValue' | 'status'>) => {
    const newItem: InventoryItem = {
      ...item,
      totalValue: item.quantity * item.unitPrice,
      status: calculateStatus(item.quantity, item.minStock),
    };
    setInventory(prev => [newItem, ...prev]);
    return newItem;
  }, []);

  const updateInventoryItem = useCallback((partNumber: string, updates: Partial<InventoryItem>) => {
    setInventory(prev => prev.map(item => {
      if (item.partNumber === partNumber) {
        const updated = { ...item, ...updates };
        updated.totalValue = updated.quantity * updated.unitPrice;
        updated.status = calculateStatus(updated.quantity, updated.minStock);
        return updated;
      }
      return item;
    }));
  }, []);

  const deleteInventoryItem = useCallback((partNumber: string) => {
    setInventory(prev => prev.filter(item => item.partNumber !== partNumber));
  }, []);

  return { inventory, addInventoryItem, updateInventoryItem, deleteInventoryItem };
}

export function useQuoteStore() {
  const [quotes, setQuotes] = useState<Quote[]>(initialQuotes);

  const addQuote = useCallback((quote: Omit<Quote, 'id' | 'createdAt'>) => {
    const today = new Date();
    const newQuote: Quote = {
      ...quote,
      id: generateId('Q-2024', quotes),
      createdAt: today.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };
    setQuotes(prev => [newQuote, ...prev]);
    return newQuote;
  }, [quotes]);

  const updateQuote = useCallback((id: string, updates: Partial<Quote>) => {
    setQuotes(prev => prev.map(quote => quote.id === id ? { ...quote, ...updates } : quote));
  }, []);

  const deleteQuote = useCallback((id: string) => {
    setQuotes(prev => prev.filter(quote => quote.id !== id));
  }, []);

  const duplicateQuote = useCallback((id: string) => {
    const original = quotes.find(q => q.id === id);
    if (original) {
      const today = new Date();
      const newQuote: Quote = {
        ...original,
        id: generateId('Q-2024', quotes),
        status: 'Draft',
        createdAt: today.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        sentAt: null,
      };
      setQuotes(prev => [newQuote, ...prev]);
      return newQuote;
    }
    return null;
  }, [quotes]);

  const sendQuote = useCallback((id: string) => {
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    updateQuote(id, { status: 'Sent', sentAt: today });
  }, [updateQuote]);

  return { quotes, addQuote, updateQuote, deleteQuote, duplicateQuote, sendQuote };
}

export function useOrderStore() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);

  const addOrder = useCallback((order: Omit<Order, 'id' | 'createdAt'>) => {
    const today = new Date();
    const newOrder: Order = {
      ...order,
      id: generateId('PO-2024', orders),
      createdAt: today.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };
    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  }, [orders]);

  const updateOrder = useCallback((id: string, updates: Partial<Order>) => {
    setOrders(prev => prev.map(order => order.id === id ? { ...order, ...updates } : order));
  }, []);

  const updateOrderStatus = useCallback((id: string, status: Order['status']) => {
    updateOrder(id, { status });
  }, [updateOrder]);

  const updatePaymentStatus = useCallback((id: string, paymentStatus: Order['paymentStatus']) => {
    updateOrder(id, { paymentStatus });
  }, [updateOrder]);

  return { orders, addOrder, updateOrder, updateOrderStatus, updatePaymentStatus };
}

export function useVendorStore() {
  const [vendors, setVendors] = useState<Vendor[]>(initialVendors);

  const addVendor = useCallback((vendor: Omit<Vendor, 'id' | 'totalOrders' | 'rating' | 'onTimeDelivery'>) => {
    const newVendor: Vendor = {
      ...vendor,
      id: generateId('VND', vendors),
      totalOrders: 0,
      rating: 0,
      onTimeDelivery: 0,
    };
    setVendors(prev => [newVendor, ...prev]);
    return newVendor;
  }, [vendors]);

  const updateVendor = useCallback((id: string, updates: Partial<Vendor>) => {
    setVendors(prev => prev.map(vendor => vendor.id === id ? { ...vendor, ...updates } : vendor));
  }, []);

  const deleteVendor = useCallback((id: string) => {
    setVendors(prev => prev.filter(vendor => vendor.id !== id));
  }, []);

  return { vendors, addVendor, updateVendor, deleteVendor };
}

export function useCustomerStore() {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);

  const addCustomer = useCallback((customer: Omit<Customer, 'id' | 'totalOrders' | 'totalSpend' | 'avgOrderValue' | 'lastOrder'>) => {
    const newCustomer: Customer = {
      ...customer,
      id: generateId('CUS', customers),
      totalOrders: 0,
      totalSpend: 0,
      avgOrderValue: 0,
      lastOrder: 'N/A',
    };
    setCustomers(prev => [newCustomer, ...prev]);
    return newCustomer;
  }, [customers]);

  const updateCustomer = useCallback((id: string, updates: Partial<Customer>) => {
    setCustomers(prev => prev.map(customer => customer.id === id ? { ...customer, ...updates } : customer));
  }, []);

  const deleteCustomer = useCallback((id: string) => {
    setCustomers(prev => prev.filter(customer => customer.id !== id));
  }, []);

  return { customers, addCustomer, updateCustomer, deleteCustomer };
}
