import { useState, useCallback } from 'react';

// Types
export interface RFQ {
  id: string;
  customer: string;
  parts: string[];
  quantity: number;
  priority: "High" | "Medium" | "Low";
  status: "Pending" | "Processing" | "Quoted" | "Won" | "Lost";
  validationStatus: "Valid" | "Invalid" | "Pending Clarification" | "Not Validated";
  validationNotes?: string;
  source: "Email" | "Portal" | "Bulk Upload" | "AI Parsed";
  receivedAt: string;
  dueDate: string;
  inventoryCheckResult?: InventoryCheckResult;
}

export interface InventoryCheckResult {
  status: "Available" | "Partially Available" | "Not Available";
  availableParts: { partNumber: string; availableQty: number; requestedQty: number }[];
  reservedStock: boolean;
}

export interface InventoryItem {
  partNumber: string;
  description: string;
  category: string;
  condition: "New" | "Serviceable" | "Overhauled";
  quantity: number;
  reservedQuantity: number;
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
  status: "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled" | "Delayed";
  paymentStatus: "Paid" | "Awaiting" | "Partial" | "Refunded";
  createdAt: string;
  expectedShip: string;
  trackingNumber?: string;
  carrierName?: string;
  actualDeliveryDate?: string;
  invoiceId?: string;
  docsComplete: boolean;
  certifications: string[];
}

export interface PurchaseOrder {
  id: string;
  vendorId: string;
  vendorName: string;
  rfqId: string;
  parts: { partNumber: string; quantity: number; unitPrice: number }[];
  totalValue: number;
  status: "Draft" | "Sent" | "Confirmed" | "Shipped" | "Delivered" | "Cancelled";
  createdAt: string;
  expectedDelivery: string;
  trackingNumber?: string;
  docsComplete: boolean;
  certifications: string[];
}

export interface VendorRFQ {
  id: string;
  rfqId: string;
  vendorId: string;
  vendorName: string;
  partNumber: string;
  quantity: number;
  status: "Pending" | "Sent" | "Replied" | "No Response" | "Follow-up Sent";
  sentAt: string;
  respondedAt?: string;
  quotedPrice?: number;
  leadTime?: string;
  confidenceScore?: number;
  notes?: string;
}

export interface VirtualInventoryResult {
  id: string;
  rfqId: string;
  platform: "ILSmart" | "PartsBase" | "Locatory" | "StockMarket.aero" | "ePlaneAI" | "AeroXchange" | "NAPA" | "AVSpares" | "Trade-A-Plane";
  partNumber: string;
  vendorName: string;
  quantity: number;
  unitPrice: number;
  condition: string;
  leadTime: string;
  confidenceScore: number;
  selected: boolean;
}

export interface Invoice {
  id: string;
  orderId: string;
  customer: string;
  totalAmount: number;
  taxAmount: number;
  status: "Draft" | "Sent" | "Paid" | "Overdue" | "Cancelled";
  createdAt: string;
  dueDate: string;
  paidAt?: string;
}

export interface Shipment {
  id: string;
  orderId: string;
  carrierName: string;
  trackingNumber: string;
  status: "Pending" | "In Transit" | "Out for Delivery" | "Delivered" | "Delayed" | "Exception";
  estimatedDelivery: string;
  actualDelivery?: string;
  lastUpdate: string;
  events: { timestamp: string; location: string; description: string }[];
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
    validationStatus: "Valid",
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
    validationStatus: "Valid",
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
    validationStatus: "Valid",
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
    validationStatus: "Valid",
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
    validationStatus: "Pending Clarification",
    validationNotes: "Part condition not specified. Awaiting customer response.",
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
    reservedQuantity: 0,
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
    reservedQuantity: 250,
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
    reservedQuantity: 0,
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
    reservedQuantity: 100,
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
    reservedQuantity: 1,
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
    docsComplete: true,
    certifications: ["COC", "8130-3"],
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
    trackingNumber: "1Z999AA10123456784",
    carrierName: "UPS",
    invoiceId: "INV-2024-002",
    docsComplete: true,
    certifications: ["COC", "8130-3", "Material Cert"],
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
    trackingNumber: "794644790138",
    carrierName: "FedEx",
    actualDeliveryDate: "Jan 14, 2026",
    invoiceId: "INV-2024-001",
    docsComplete: true,
    certifications: ["COC", "8130-3"],
  },
];

const initialPurchaseOrders: PurchaseOrder[] = [
  {
    id: "VEND-PO-001",
    vendorId: "VND-001",
    vendorName: "Aerospace Components Inc.",
    rfqId: "RFQ-2024-001",
    parts: [{ partNumber: "5951680-3", quantity: 10, unitPrice: 2200.0 }],
    totalValue: 22000.0,
    status: "Confirmed",
    createdAt: "Jan 15, 2026",
    expectedDelivery: "Jan 25, 2026",
    docsComplete: true,
    certifications: ["COC", "8130-3"],
  },
  {
    id: "VEND-PO-002",
    vendorId: "VND-003",
    vendorName: "Pacific Aerospace Supply",
    rfqId: "RFQ-2024-005",
    parts: [{ partNumber: "69-37523-1", quantity: 2, unitPrice: 16500.0 }],
    totalValue: 33000.0,
    status: "Sent",
    createdAt: "Jan 18, 2026",
    expectedDelivery: "Feb 01, 2026",
    docsComplete: false,
    certifications: [],
  },
];

const initialVendorRFQs: VendorRFQ[] = [
  {
    id: "VRFQ-001",
    rfqId: "RFQ-2024-001",
    vendorId: "VND-001",
    vendorName: "Aerospace Components Inc.",
    partNumber: "5951680-3",
    quantity: 10,
    status: "Replied",
    sentAt: "Jan 14, 2026",
    respondedAt: "Jan 14, 2026",
    quotedPrice: 2200.0,
    leadTime: "10 days",
    confidenceScore: 92,
  },
  {
    id: "VRFQ-002",
    rfqId: "RFQ-2024-001",
    vendorId: "VND-002",
    vendorName: "Global Aviation Parts",
    partNumber: "5951680-3",
    quantity: 10,
    status: "Replied",
    sentAt: "Jan 14, 2026",
    respondedAt: "Jan 15, 2026",
    quotedPrice: 2350.0,
    leadTime: "7 days",
    confidenceScore: 88,
  },
  {
    id: "VRFQ-003",
    rfqId: "RFQ-2024-005",
    vendorId: "VND-003",
    vendorName: "Pacific Aerospace Supply",
    partNumber: "69-37523-1",
    quantity: 2,
    status: "Sent",
    sentAt: "Jan 18, 2026",
  },
];

const initialVirtualInventoryResults: VirtualInventoryResult[] = [
  {
    id: "VIR-001",
    rfqId: "RFQ-2024-001",
    platform: "ILSmart",
    partNumber: "5951680-3",
    vendorName: "Apex Aviation Supply",
    quantity: 15,
    unitPrice: 2280.0,
    condition: "New",
    leadTime: "12 days",
    confidenceScore: 85,
    selected: false,
  },
  {
    id: "VIR-002",
    rfqId: "RFQ-2024-001",
    platform: "PartsBase",
    partNumber: "5951680-3",
    vendorName: "SkyParts International",
    quantity: 8,
    unitPrice: 2320.0,
    condition: "New",
    leadTime: "8 days",
    confidenceScore: 91,
    selected: true,
  },
  {
    id: "VIR-003",
    rfqId: "RFQ-2024-005",
    platform: "ePlaneAI",
    partNumber: "69-37523-1",
    vendorName: "Continental Parts Co.",
    quantity: 3,
    unitPrice: 17200.0,
    condition: "Overhauled",
    leadTime: "14 days",
    confidenceScore: 78,
    selected: false,
  },
];

const initialInvoices: Invoice[] = [
  {
    id: "INV-2024-001",
    orderId: "PO-2024-003",
    customer: "British Airways",
    totalAmount: 15200.0,
    taxAmount: 0,
    status: "Paid",
    createdAt: "Jan 10, 2026",
    dueDate: "Feb 10, 2026",
    paidAt: "Jan 12, 2026",
  },
  {
    id: "INV-2024-002",
    orderId: "PO-2024-002",
    customer: "FedEx Express",
    totalAmount: 4375.0,
    taxAmount: 0,
    status: "Sent",
    createdAt: "Jan 15, 2026",
    dueDate: "Feb 15, 2026",
  },
];

const initialShipments: Shipment[] = [
  {
    id: "SHIP-001",
    orderId: "PO-2024-002",
    carrierName: "UPS",
    trackingNumber: "1Z999AA10123456784",
    status: "In Transit",
    estimatedDelivery: "Jan 20, 2026",
    lastUpdate: "Jan 18, 2026",
    events: [
      { timestamp: "Jan 18, 2026 14:30", location: "Memphis, TN", description: "Departed facility" },
      { timestamp: "Jan 18, 2026 08:15", location: "Memphis, TN", description: "Arrived at hub" },
      { timestamp: "Jan 17, 2026 16:00", location: "Los Angeles, CA", description: "Shipment picked up" },
    ],
  },
  {
    id: "SHIP-002",
    orderId: "PO-2024-003",
    carrierName: "FedEx",
    trackingNumber: "794644790138",
    status: "Delivered",
    estimatedDelivery: "Jan 14, 2026",
    actualDelivery: "Jan 14, 2026",
    lastUpdate: "Jan 14, 2026",
    events: [
      { timestamp: "Jan 14, 2026 10:30", location: "London, UK", description: "Delivered - Signed by: J. SMITH" },
      { timestamp: "Jan 14, 2026 08:00", location: "London, UK", description: "Out for delivery" },
      { timestamp: "Jan 13, 2026 22:00", location: "London, UK", description: "Arrived at local facility" },
    ],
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

  const addRFQ = useCallback((rfq: Omit<RFQ, 'id' | 'receivedAt' | 'validationStatus'>) => {
    const newRFQ: RFQ = {
      ...rfq,
      id: generateId('RFQ-2024', rfqs),
      receivedAt: 'Just now',
      validationStatus: 'Not Validated',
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

  const validateRFQ = useCallback((id: string, status: RFQ['validationStatus'], notes?: string) => {
    updateRFQ(id, { validationStatus: status, validationNotes: notes });
  }, [updateRFQ]);

  const requestClarification = useCallback((id: string, notes: string) => {
    updateRFQ(id, { validationStatus: 'Pending Clarification', validationNotes: notes });
  }, [updateRFQ]);

  const setInventoryCheckResult = useCallback((id: string, result: InventoryCheckResult) => {
    updateRFQ(id, { inventoryCheckResult: result });
  }, [updateRFQ]);

  return { rfqs, addRFQ, updateRFQ, deleteRFQ, updateRFQStatus, validateRFQ, requestClarification, setInventoryCheckResult };
}

export function useInventoryStore() {
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);

  const calculateStatus = (quantity: number, reservedQuantity: number, minStock: number): InventoryItem['status'] => {
    const available = quantity - reservedQuantity;
    if (available === 0) return 'out-of-stock';
    if (available < minStock * 0.5) return 'critical';
    if (available < minStock) return 'low-stock';
    return 'in-stock';
  };

  const addInventoryItem = useCallback((item: Omit<InventoryItem, 'totalValue' | 'status' | 'reservedQuantity'>) => {
    const newItem: InventoryItem = {
      ...item,
      reservedQuantity: 0,
      totalValue: item.quantity * item.unitPrice,
      status: calculateStatus(item.quantity, 0, item.minStock),
    };
    setInventory(prev => [newItem, ...prev]);
    return newItem;
  }, []);

  const updateInventoryItem = useCallback((partNumber: string, updates: Partial<InventoryItem>) => {
    setInventory(prev => prev.map(item => {
      if (item.partNumber === partNumber) {
        const updated = { ...item, ...updates };
        updated.totalValue = updated.quantity * updated.unitPrice;
        updated.status = calculateStatus(updated.quantity, updated.reservedQuantity, updated.minStock);
        return updated;
      }
      return item;
    }));
  }, []);

  const deleteInventoryItem = useCallback((partNumber: string) => {
    setInventory(prev => prev.filter(item => item.partNumber !== partNumber));
  }, []);

  const reserveStock = useCallback((partNumber: string, quantity: number) => {
    setInventory(prev => prev.map(item => {
      if (item.partNumber === partNumber) {
        const newReserved = item.reservedQuantity + quantity;
        return {
          ...item,
          reservedQuantity: newReserved,
          status: calculateStatus(item.quantity, newReserved, item.minStock),
        };
      }
      return item;
    }));
  }, []);

  const releaseStock = useCallback((partNumber: string, quantity: number) => {
    setInventory(prev => prev.map(item => {
      if (item.partNumber === partNumber) {
        const newReserved = Math.max(0, item.reservedQuantity - quantity);
        return {
          ...item,
          reservedQuantity: newReserved,
          status: calculateStatus(item.quantity, newReserved, item.minStock),
        };
      }
      return item;
    }));
  }, []);

  const checkAvailability = useCallback((partNumbers: string[], quantities: number[]) => {
    const results: { partNumber: string; availableQty: number; requestedQty: number }[] = [];
    partNumbers.forEach((pn, idx) => {
      const item = inventory.find(i => i.partNumber === pn);
      const availableQty = item ? item.quantity - item.reservedQuantity : 0;
      results.push({ partNumber: pn, availableQty, requestedQty: quantities[idx] || 0 });
    });
    return results;
  }, [inventory]);

  return { inventory, addInventoryItem, updateInventoryItem, deleteInventoryItem, reserveStock, releaseStock, checkAvailability };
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

  const addOrder = useCallback((order: Omit<Order, 'id' | 'createdAt' | 'docsComplete' | 'certifications'>) => {
    const today = new Date();
    const newOrder: Order = {
      ...order,
      id: generateId('PO-2024', orders),
      createdAt: today.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      docsComplete: false,
      certifications: [],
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

  const attachCertification = useCallback((id: string, certification: string) => {
    setOrders(prev => prev.map(order => {
      if (order.id === id) {
        const certs = [...order.certifications, certification];
        return { ...order, certifications: certs, docsComplete: certs.length >= 2 };
      }
      return order;
    }));
  }, []);

  const setTrackingInfo = useCallback((id: string, trackingNumber: string, carrierName: string) => {
    updateOrder(id, { trackingNumber, carrierName, status: 'Shipped' });
  }, [updateOrder]);

  return { orders, addOrder, updateOrder, updateOrderStatus, updatePaymentStatus, attachCertification, setTrackingInfo };
}

export function usePurchaseOrderStore() {
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(initialPurchaseOrders);

  const addPurchaseOrder = useCallback((po: Omit<PurchaseOrder, 'id' | 'createdAt' | 'docsComplete' | 'certifications'>) => {
    const today = new Date();
    const newPO: PurchaseOrder = {
      ...po,
      id: generateId('VEND-PO', purchaseOrders),
      createdAt: today.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      docsComplete: false,
      certifications: [],
    };
    setPurchaseOrders(prev => [newPO, ...prev]);
    return newPO;
  }, [purchaseOrders]);

  const updatePurchaseOrder = useCallback((id: string, updates: Partial<PurchaseOrder>) => {
    setPurchaseOrders(prev => prev.map(po => po.id === id ? { ...po, ...updates } : po));
  }, []);

  const deletePurchaseOrder = useCallback((id: string) => {
    setPurchaseOrders(prev => prev.filter(po => po.id !== id));
  }, []);

  return { purchaseOrders, addPurchaseOrder, updatePurchaseOrder, deletePurchaseOrder };
}

export function useVendorRFQStore() {
  const [vendorRFQs, setVendorRFQs] = useState<VendorRFQ[]>(initialVendorRFQs);

  const addVendorRFQ = useCallback((rfq: Omit<VendorRFQ, 'id' | 'sentAt' | 'status'>) => {
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const newRFQ: VendorRFQ = {
      ...rfq,
      id: generateId('VRFQ', vendorRFQs),
      sentAt: today,
      status: 'Sent',
    };
    setVendorRFQs(prev => [newRFQ, ...prev]);
    return newRFQ;
  }, [vendorRFQs]);

  const updateVendorRFQ = useCallback((id: string, updates: Partial<VendorRFQ>) => {
    setVendorRFQs(prev => prev.map(rfq => rfq.id === id ? { ...rfq, ...updates } : rfq));
  }, []);

  const recordVendorResponse = useCallback((id: string, quotedPrice: number, leadTime: string, confidenceScore: number) => {
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    updateVendorRFQ(id, {
      status: 'Replied',
      respondedAt: today,
      quotedPrice,
      leadTime,
      confidenceScore,
    });
  }, [updateVendorRFQ]);

  const sendFollowUp = useCallback((id: string) => {
    updateVendorRFQ(id, { status: 'Follow-up Sent' });
  }, [updateVendorRFQ]);

  const markNoResponse = useCallback((id: string) => {
    updateVendorRFQ(id, { status: 'No Response' });
  }, [updateVendorRFQ]);

  return { vendorRFQs, addVendorRFQ, updateVendorRFQ, recordVendorResponse, sendFollowUp, markNoResponse };
}

export function useVirtualInventoryStore() {
  const [results, setResults] = useState<VirtualInventoryResult[]>(initialVirtualInventoryResults);

  const addResult = useCallback((result: Omit<VirtualInventoryResult, 'id' | 'selected'>) => {
    const newResult: VirtualInventoryResult = {
      ...result,
      id: generateId('VIR', results),
      selected: false,
    };
    setResults(prev => [newResult, ...prev]);
    return newResult;
  }, [results]);

  const selectResult = useCallback((id: string, selected: boolean) => {
    setResults(prev => prev.map(r => r.id === id ? { ...r, selected } : r));
  }, []);

  const getResultsByRFQ = useCallback((rfqId: string) => {
    return results.filter(r => r.rfqId === rfqId);
  }, [results]);

  return { results, addResult, selectResult, getResultsByRFQ };
}

export function useInvoiceStore() {
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);

  const addInvoice = useCallback((invoice: Omit<Invoice, 'id' | 'createdAt' | 'status'>) => {
    const today = new Date();
    const newInvoice: Invoice = {
      ...invoice,
      id: generateId('INV-2024', invoices),
      createdAt: today.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Draft',
    };
    setInvoices(prev => [newInvoice, ...prev]);
    return newInvoice;
  }, [invoices]);

  const updateInvoice = useCallback((id: string, updates: Partial<Invoice>) => {
    setInvoices(prev => prev.map(inv => inv.id === id ? { ...inv, ...updates } : inv));
  }, []);

  const sendInvoice = useCallback((id: string) => {
    updateInvoice(id, { status: 'Sent' });
  }, [updateInvoice]);

  const markPaid = useCallback((id: string) => {
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    updateInvoice(id, { status: 'Paid', paidAt: today });
  }, [updateInvoice]);

  return { invoices, addInvoice, updateInvoice, sendInvoice, markPaid };
}

export function useShipmentStore() {
  const [shipments, setShipments] = useState<Shipment[]>(initialShipments);

  const addShipment = useCallback((shipment: Omit<Shipment, 'id' | 'lastUpdate' | 'events'>) => {
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const newShipment: Shipment = {
      ...shipment,
      id: generateId('SHIP', shipments),
      lastUpdate: today,
      events: [{ timestamp: today, location: 'Origin', description: 'Shipment created' }],
    };
    setShipments(prev => [newShipment, ...prev]);
    return newShipment;
  }, [shipments]);

  const updateShipment = useCallback((id: string, updates: Partial<Shipment>) => {
    setShipments(prev => prev.map(ship => ship.id === id ? { ...ship, ...updates } : ship));
  }, []);

  const addTrackingEvent = useCallback((id: string, event: { timestamp: string; location: string; description: string }) => {
    setShipments(prev => prev.map(ship => {
      if (ship.id === id) {
        return {
          ...ship,
          events: [event, ...ship.events],
          lastUpdate: event.timestamp,
        };
      }
      return ship;
    }));
  }, []);

  const markDelivered = useCallback((id: string) => {
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    updateShipment(id, { status: 'Delivered', actualDelivery: today });
  }, [updateShipment]);

  const markDelayed = useCallback((id: string, newEstimate: string) => {
    updateShipment(id, { status: 'Delayed', estimatedDelivery: newEstimate });
  }, [updateShipment]);

  return { shipments, addShipment, updateShipment, addTrackingEvent, markDelivered, markDelayed };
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

  const markInactive = useCallback((id: string) => {
    updateVendor(id, { status: 'Inactive' });
  }, [updateVendor]);

  return { vendors, addVendor, updateVendor, deleteVendor, markInactive };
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
