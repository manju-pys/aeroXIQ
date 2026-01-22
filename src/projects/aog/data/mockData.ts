// Mock data for AOG SaaS Platform

export type AOGPriority = 'critical' | 'urgent' | 'standard';

export interface AOGRequest {
  id: string;
  tailNumber: string;
  operator: string;
  aircraftType: string;
  location: string;
  locationName: string;
  ataChapter: string;
  partNumber: string;
  partDescription: string;
  faultDescription: string;
  priority: AOGPriority;
  createdAt: Date;
  timeOnGround: number; // minutes
  status: 'pending' | 'quoted' | 'accepted' | 'shipped' | 'delivered';
  melReference?: string;
}

export interface PartInventory {
  id: string;
  partNumber: string;
  description: string;
  ataChapter: string;
  applicableAircraft: string[];
  locations: {
    warehouse: string;
    stock: number;
    leadTime: string;
  }[];
  unitPrice: number;
  condition: 'new' | 'serviceable' | 'overhauled';
  certifications: string[];
}

export interface Quote {
  id: string;
  aogRequestId: string;
  lineItems: {
    partNumber: string;
    description: string;
    quantity: number;
    unitPrice: number;
    leadTime: string;
  }[];
  shippingMethod: string;
  shippingCost: number;
  totalPrice: number;
  validUntil: Date;
  status: 'draft' | 'submitted' | 'accepted' | 'declined';
  createdAt: Date;
}

export interface Order {
  id: string;
  quoteId: string;
  aogRequestId: string;
  tailNumber: string;
  operator: string;
  status: 'confirmed' | 'processing' | 'shipped' | 'in_transit' | 'delivered';
  trackingNumber?: string;
  carrier?: string;
  estimatedDelivery?: Date;
  actualDelivery?: Date;
  createdAt: Date;
  lineItems: {
    partNumber: string;
    description: string;
    quantity: number;
  }[];
}

// Generate realistic AOG requests
export const mockAOGRequests: AOGRequest[] = [
  {
    id: 'AOG-2024-001',
    tailNumber: 'N789UA',
    operator: 'United Airlines',
    aircraftType: 'B737-900ER',
    location: 'ORD',
    locationName: "Chicago O'Hare",
    ataChapter: 'ATA 32',
    partNumber: '65C26957-31',
    partDescription: 'Main Landing Gear Actuator',
    faultDescription: 'MLG retract actuator leaking hydraulic fluid. Aircraft unable to depart.',
    priority: 'critical',
    createdAt: new Date(Date.now() - 45 * 60 * 1000),
    timeOnGround: 45,
    status: 'pending',
    melReference: 'MEL 32-31-01',
  },
  {
    id: 'AOG-2024-002',
    tailNumber: 'D-AIKL',
    operator: 'Lufthansa',
    aircraftType: 'A350-900',
    location: 'FRA',
    locationName: 'Frankfurt',
    ataChapter: 'ATA 21',
    partNumber: 'V2500-A5-PKG-01',
    partDescription: 'Pack Flow Control Valve',
    faultDescription: 'Pack 1 flow control valve failure. ECAM fault.',
    priority: 'critical',
    createdAt: new Date(Date.now() - 120 * 60 * 1000),
    timeOnGround: 120,
    status: 'quoted',
    melReference: 'MEL 21-51-01',
  },
  {
    id: 'AOG-2024-003',
    tailNumber: 'G-ZBKF',
    operator: 'British Airways',
    aircraftType: 'B787-9',
    location: 'LHR',
    locationName: 'London Heathrow',
    ataChapter: 'ATA 29',
    partNumber: '786342-001',
    partDescription: 'Hydraulic Pump Assembly',
    faultDescription: 'HYD SYS 2 pump low output. Requires replacement.',
    priority: 'urgent',
    createdAt: new Date(Date.now() - 180 * 60 * 1000),
    timeOnGround: 180,
    status: 'pending',
  },
  {
    id: 'AOG-2024-004',
    tailNumber: 'VH-ZNE',
    operator: 'Qantas',
    aircraftType: 'B787-9',
    location: 'SYD',
    locationName: 'Sydney',
    ataChapter: 'ATA 34',
    partNumber: 'ADIRU-3000',
    partDescription: 'Air Data Inertial Reference Unit',
    faultDescription: 'ADIRU 1 unreliable. Dispatch not permitted.',
    priority: 'critical',
    createdAt: new Date(Date.now() - 30 * 60 * 1000),
    timeOnGround: 30,
    status: 'pending',
    melReference: 'MEL 34-10-01',
  },
  {
    id: 'AOG-2024-005',
    tailNumber: 'JA825A',
    operator: 'All Nippon Airways',
    aircraftType: 'B777-300ER',
    location: 'NRT',
    locationName: 'Tokyo Narita',
    ataChapter: 'ATA 27',
    partNumber: 'FCC-700B',
    partDescription: 'Flight Control Computer',
    faultDescription: 'FCC 2 failure. Redundancy lost.',
    priority: 'urgent',
    createdAt: new Date(Date.now() - 240 * 60 * 1000),
    timeOnGround: 240,
    status: 'accepted',
  },
  {
    id: 'AOG-2024-006',
    tailNumber: 'A6-EQM',
    operator: 'Emirates',
    aircraftType: 'B777-300ER',
    location: 'DXB',
    locationName: 'Dubai',
    ataChapter: 'ATA 24',
    partNumber: 'APU-131-9B',
    partDescription: 'APU Starter Motor',
    faultDescription: 'APU starter motor failure. Unable to start APU.',
    priority: 'standard',
    createdAt: new Date(Date.now() - 360 * 60 * 1000),
    timeOnGround: 360,
    status: 'shipped',
  },
  {
    id: 'AOG-2024-007',
    tailNumber: 'F-HTYA',
    operator: 'Air France',
    aircraftType: 'A320neo',
    location: 'CDG',
    locationName: 'Paris CDG',
    ataChapter: 'ATA 73',
    partNumber: 'LEAP-1A-FUEL-VLV',
    partDescription: 'Engine Fuel Metering Valve',
    faultDescription: 'ENG 1 fuel flow erratic. Valve replacement required.',
    priority: 'critical',
    createdAt: new Date(Date.now() - 15 * 60 * 1000),
    timeOnGround: 15,
    status: 'pending',
    melReference: 'MEL 73-21-01',
  },
];

export const mockPartsInventory: PartInventory[] = [
  {
    id: 'INV-001',
    partNumber: '65C26957-31',
    description: 'Main Landing Gear Actuator',
    ataChapter: 'ATA 32',
    applicableAircraft: ['B737-800', 'B737-900ER', 'B737 MAX 8'],
    locations: [
      { warehouse: 'Miami Hub', stock: 2, leadTime: '4 hours' },
      { warehouse: 'London Depot', stock: 1, leadTime: '8 hours' },
      { warehouse: 'Singapore', stock: 0, leadTime: '24 hours' },
    ],
    unitPrice: 45000,
    condition: 'serviceable',
    certifications: ['FAA 8130-3', 'EASA Form 1'],
  },
  {
    id: 'INV-002',
    partNumber: 'V2500-A5-PKG-01',
    description: 'Pack Flow Control Valve',
    ataChapter: 'ATA 21',
    applicableAircraft: ['A320', 'A320neo', 'A321'],
    locations: [
      { warehouse: 'Miami Hub', stock: 3, leadTime: '4 hours' },
      { warehouse: 'Frankfurt', stock: 2, leadTime: '6 hours' },
    ],
    unitPrice: 12500,
    condition: 'new',
    certifications: ['FAA 8130-3', 'EASA Form 1'],
  },
  {
    id: 'INV-003',
    partNumber: '786342-001',
    description: 'Hydraulic Pump Assembly',
    ataChapter: 'ATA 29',
    applicableAircraft: ['B787-8', 'B787-9', 'B787-10'],
    locations: [
      { warehouse: 'Seattle', stock: 1, leadTime: '6 hours' },
      { warehouse: 'London Depot', stock: 0, leadTime: 'On Order - 5 days' },
    ],
    unitPrice: 78000,
    condition: 'overhauled',
    certifications: ['FAA 8130-3', 'EASA Form 1', 'CAAC'],
  },
  {
    id: 'INV-004',
    partNumber: 'ADIRU-3000',
    description: 'Air Data Inertial Reference Unit',
    ataChapter: 'ATA 34',
    applicableAircraft: ['B787-8', 'B787-9', 'B787-10', 'A350-900'],
    locations: [
      { warehouse: 'Miami Hub', stock: 2, leadTime: '4 hours' },
      { warehouse: 'Singapore', stock: 1, leadTime: '12 hours' },
      { warehouse: 'Sydney', stock: 1, leadTime: '8 hours' },
    ],
    unitPrice: 125000,
    condition: 'new',
    certifications: ['FAA 8130-3', 'EASA Form 1', 'TCCA'],
  },
  {
    id: 'INV-005',
    partNumber: 'FCC-700B',
    description: 'Flight Control Computer',
    ataChapter: 'ATA 27',
    applicableAircraft: ['B777-200', 'B777-300', 'B777-300ER'],
    locations: [
      { warehouse: 'Miami Hub', stock: 1, leadTime: '4 hours' },
      { warehouse: 'Tokyo', stock: 2, leadTime: '6 hours' },
    ],
    unitPrice: 215000,
    condition: 'serviceable',
    certifications: ['FAA 8130-3', 'EASA Form 1', 'JCAB'],
  },
  {
    id: 'INV-006',
    partNumber: 'APU-131-9B',
    description: 'APU Starter Motor',
    ataChapter: 'ATA 24',
    applicableAircraft: ['B777-200', 'B777-300', 'B777-300ER', 'B787-9'],
    locations: [
      { warehouse: 'Dubai', stock: 3, leadTime: '2 hours' },
      { warehouse: 'Miami Hub', stock: 2, leadTime: '12 hours' },
    ],
    unitPrice: 18500,
    condition: 'new',
    certifications: ['FAA 8130-3', 'EASA Form 1'],
  },
  {
    id: 'INV-007',
    partNumber: 'LEAP-1A-FUEL-VLV',
    description: 'Engine Fuel Metering Valve',
    ataChapter: 'ATA 73',
    applicableAircraft: ['A320neo', 'A321neo'],
    locations: [
      { warehouse: 'Paris', stock: 2, leadTime: '4 hours' },
      { warehouse: 'Miami Hub', stock: 1, leadTime: '18 hours' },
    ],
    unitPrice: 34000,
    condition: 'new',
    certifications: ['FAA 8130-3', 'EASA Form 1'],
  },
  {
    id: 'INV-008',
    partNumber: 'IDG-250-GE90',
    description: 'Integrated Drive Generator',
    ataChapter: 'ATA 24',
    applicableAircraft: ['B777-200', 'B777-300', 'B777-300ER'],
    locations: [
      { warehouse: 'Miami Hub', stock: 4, leadTime: '4 hours' },
      { warehouse: 'London Depot', stock: 2, leadTime: '8 hours' },
      { warehouse: 'Hong Kong', stock: 1, leadTime: '14 hours' },
    ],
    unitPrice: 95000,
    condition: 'overhauled',
    certifications: ['FAA 8130-3', 'EASA Form 1'],
  },
];

export const mockOrders: Order[] = [
  {
    id: 'ORD-2024-001',
    quoteId: 'QT-2024-015',
    aogRequestId: 'AOG-2024-006',
    tailNumber: 'A6-EQM',
    operator: 'Emirates',
    status: 'in_transit',
    trackingNumber: 'DHL-7845692341',
    carrier: 'DHL Express',
    estimatedDelivery: new Date(Date.now() + 4 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
    lineItems: [
      { partNumber: 'APU-131-9B', description: 'APU Starter Motor', quantity: 1 },
    ],
  },
  {
    id: 'ORD-2024-002',
    quoteId: 'QT-2024-012',
    aogRequestId: 'AOG-2024-005',
    tailNumber: 'JA825A',
    operator: 'All Nippon Airways',
    status: 'shipped',
    trackingNumber: 'FDX-5678901234',
    carrier: 'FedEx Priority',
    estimatedDelivery: new Date(Date.now() + 6 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
    lineItems: [
      { partNumber: 'FCC-700B', description: 'Flight Control Computer', quantity: 1 },
    ],
  },
  {
    id: 'ORD-2024-003',
    quoteId: 'QT-2024-008',
    aogRequestId: 'AOG-2024-010',
    tailNumber: 'HL8258',
    operator: 'Korean Air',
    status: 'delivered',
    trackingNumber: 'UPS-1234567890',
    carrier: 'UPS Express Critical',
    estimatedDelivery: new Date(Date.now() - 2 * 60 * 60 * 1000),
    actualDelivery: new Date(Date.now() - 2 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    lineItems: [
      { partNumber: 'IDG-250-GE90', description: 'Integrated Drive Generator', quantity: 1 },
    ],
  },
  {
    id: 'ORD-2024-004',
    quoteId: 'QT-2024-016',
    aogRequestId: 'AOG-2024-002',
    tailNumber: 'D-AIKL',
    operator: 'Lufthansa',
    status: 'processing',
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    lineItems: [
      { partNumber: 'V2500-A5-PKG-01', description: 'Pack Flow Control Valve', quantity: 1 },
    ],
  },
  {
    id: 'ORD-2024-005',
    quoteId: 'QT-2024-010',
    aogRequestId: 'AOG-2024-008',
    tailNumber: 'C-FITU',
    operator: 'Air Canada',
    status: 'confirmed',
    createdAt: new Date(Date.now() - 30 * 60 * 1000),
    lineItems: [
      { partNumber: '786342-001', description: 'Hydraulic Pump Assembly', quantity: 1 },
    ],
  },
];

// Stats for dashboard
export const dashboardStats = {
  activeAOGs: 7,
  criticalCount: 4,
  urgentCount: 2,
  standardCount: 1,
  pendingQuotes: 4,
  ordersInTransit: 2,
  avgResponseTime: '23 min',
  mttr: '4.2 hrs',
};
