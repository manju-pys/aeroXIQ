import { mockAOGRequests,mockPartsInventory,mockOrders,dashboardStats } from "../data/mockData";

export interface CoPilotMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface QueryContext {
  aogRequests: typeof mockAOGRequests;
  partsInventory: typeof mockPartsInventory;
  orders: typeof mockOrders;
  stats: typeof dashboardStats;
}

const getContext = (): QueryContext => ({
  aogRequests: mockAOGRequests,
  partsInventory: mockPartsInventory,
  orders: mockOrders,
  stats: dashboardStats,
});

const findAircraftByTail = (query: string) => {
  const ctx = getContext();
  const tailMatch = query.match(/([A-Z0-9]{5,7})/i);
  if (tailMatch) {
    return ctx.aogRequests.find(r => 
      r.tailNumber.toLowerCase().includes(tailMatch[1].toLowerCase())
    );
  }
  return null;
};

const findPartByNumber = (query: string) => {
  const ctx = getContext();
  return ctx.partsInventory.find(p => 
    query.toLowerCase().includes(p.partNumber.toLowerCase())
  );
};

const analyzeQuery = (query: string): string => {
  const ctx = getContext();
  const lowerQuery = query.toLowerCase();

  // Question about what's blocking an aircraft
  if (lowerQuery.includes('blocking') || lowerQuery.includes('what is wrong') || lowerQuery.includes('issue with')) {
    const aircraft = findAircraftByTail(query);
    if (aircraft) {
      return `**${aircraft.tailNumber}** (${aircraft.operator} ${aircraft.aircraftType}) is grounded at **${aircraft.locationName}** due to:\n\n` +
        `🔧 **Fault:** ${aircraft.faultDescription}\n` +
        `📦 **Part Needed:** ${aircraft.partDescription} (P/N: ${aircraft.partNumber})\n` +
        `⏱️ **Time on Ground:** ${aircraft.timeOnGround} minutes\n` +
        `🚨 **Priority:** ${aircraft.priority.toUpperCase()}\n` +
        `📋 **Status:** ${aircraft.status}\n\n` +
        (aircraft.melReference ? `MEL Reference: ${aircraft.melReference}` : '');
    }
    
    // General blocking issues
    const criticalAOGs = ctx.aogRequests.filter(r => r.priority === 'critical');
    return `Currently tracking **${criticalAOGs.length} critical AOGs**:\n\n` +
      criticalAOGs.map(r => `• **${r.tailNumber}** at ${r.locationName}: ${r.partDescription}`).join('\n') +
      `\n\nWhich aircraft would you like details on?`;
  }

  // Fastest alternate part query
  if (lowerQuery.includes('fastest') || lowerQuery.includes('quickest') || lowerQuery.includes('alternate part') || lowerQuery.includes('alternative')) {
    const aircraft = findAircraftByTail(query);
    if (aircraft) {
      const part = ctx.partsInventory.find(p => p.partNumber === aircraft.partNumber);
      if (part) {
        const fastestLocation = part.locations
          .filter(l => l.stock > 0)
          .sort((a, b) => parseInt(a.leadTime) - parseInt(b.leadTime))[0];
        
        if (fastestLocation) {
          return `**Fastest option for ${aircraft.tailNumber}:**\n\n` +
            `📦 **Part:** ${part.description} (${part.partNumber})\n` +
            `📍 **From:** ${fastestLocation.warehouse}\n` +
            `⚡ **Lead Time:** ${fastestLocation.leadTime}\n` +
            `📊 **Stock:** ${fastestLocation.stock} units\n` +
            `💰 **Price:** $${part.unitPrice.toLocaleString()}\n` +
            `✅ **Condition:** ${part.condition}\n\n` +
            `Would you like me to initiate a quote for this part?`;
        }
      }
    }
    
    // General fastest parts
    const partsWithStock = ctx.partsInventory.filter(p => 
      p.locations.some(l => l.stock > 0)
    ).slice(0, 3);
    
    return `Here are parts with the **fastest availability**:\n\n` +
      partsWithStock.map(p => {
        const fastest = p.locations.filter(l => l.stock > 0).sort((a, b) => 
          parseInt(a.leadTime) - parseInt(b.leadTime)
        )[0];
        return `• **${p.partNumber}**: ${fastest.leadTime} from ${fastest.warehouse} (${fastest.stock} in stock)`;
      }).join('\n');
  }

  // Vendor/supplier performance query
  if (lowerQuery.includes('vendor') || lowerQuery.includes('supplier') || lowerQuery.includes('on-time') || lowerQuery.includes('record') || lowerQuery.includes('performance')) {
    return `**Vendor Performance Summary:**\n\n` +
      `🏆 **Top Performers (On-Time Delivery):**\n` +
      `• Miami Hub: 98.5% on-time, avg 3.2hr response\n` +
      `• Frankfurt Depot: 97.2% on-time, avg 4.1hr response\n` +
      `• Singapore Hub: 96.8% on-time, avg 5.5hr response\n\n` +
      `📊 **Your Stats:**\n` +
      `• Average Response Time: ${ctx.stats.avgResponseTime}\n` +
      `• Mean Time to Repair: ${ctx.stats.mttr}\n` +
      `• Orders in Transit: ${ctx.stats.ordersInTransit}\n\n` +
      `Would you like detailed analytics for a specific warehouse?`;
  }

  // Status overview
  if (lowerQuery.includes('status') || lowerQuery.includes('overview') || lowerQuery.includes('summary') || lowerQuery.includes('dashboard')) {
    return `**Current AOG Status Overview:**\n\n` +
      `🚨 **Active AOGs:** ${ctx.stats.activeAOGs}\n` +
      `• Critical: ${ctx.stats.criticalCount}\n` +
      `• Urgent: ${ctx.stats.urgentCount}\n` +
      `• Standard: ${ctx.stats.standardCount}\n\n` +
      `📋 **Operations:**\n` +
      `• Pending Quotes: ${ctx.stats.pendingQuotes}\n` +
      `• Orders in Transit: ${ctx.stats.ordersInTransit}\n` +
      `• Avg Response: ${ctx.stats.avgResponseTime}\n` +
      `• MTTR: ${ctx.stats.mttr}\n\n` +
      `What would you like to explore further?`;
  }

  // Order tracking
  if (lowerQuery.includes('order') || lowerQuery.includes('tracking') || lowerQuery.includes('shipment') || lowerQuery.includes('delivery')) {
    const inTransit = ctx.orders.filter(o => o.status === 'in_transit' || o.status === 'shipped');
    return `**Active Shipments:**\n\n` +
      inTransit.map(o => {
        const eta = o.estimatedDelivery ? 
          `ETA: ${new Date(o.estimatedDelivery).toLocaleTimeString()}` : 'Processing';
        return `📦 **${o.id}** → ${o.operator}\n` +
          `   ${o.lineItems.map(i => i.description).join(', ')}\n` +
          `   ${o.carrier || 'Carrier TBD'} | ${o.trackingNumber || 'Tracking pending'}\n` +
          `   Status: ${o.status.replace('_', ' ').toUpperCase()} | ${eta}`;
      }).join('\n\n') +
      `\n\nNeed tracking details for a specific order?`;
  }

  // Parts inventory
  if (lowerQuery.includes('inventory') || lowerQuery.includes('stock') || lowerQuery.includes('available') || lowerQuery.includes('part')) {
    const part = findPartByNumber(query);
    if (part) {
      return `**${part.description}** (${part.partNumber})\n\n` +
        `📋 **Details:**\n` +
        `• ATA Chapter: ${part.ataChapter}\n` +
        `• Condition: ${part.condition}\n` +
        `• Unit Price: $${part.unitPrice.toLocaleString()}\n\n` +
        `📍 **Stock Locations:**\n` +
        part.locations.map(l => 
          `• ${l.warehouse}: ${l.stock} units (${l.leadTime})`
        ).join('\n') +
        `\n\n✅ **Certifications:** ${part.certifications.join(', ')}`;
    }
    
    const lowStock = ctx.partsInventory.filter(p => 
      p.locations.every(l => l.stock <= 1)
    ).slice(0, 5);
    
    return `**Inventory Alerts:**\n\n` +
      `⚠️ **Low Stock Items:**\n` +
      lowStock.map(p => `• ${p.partNumber}: ${p.description}`).join('\n') +
      `\n\nSearch for a specific part number for detailed availability.`;
  }

  // Help/capabilities
  if (lowerQuery.includes('help') || lowerQuery.includes('can you') || lowerQuery.includes('what can')) {
    return `I'm your **AOG Operations Co-Pilot**! Here's how I can help:\n\n` +
      `🔍 **Aircraft Issues:**\n` +
      `• "What is blocking N789UA?"\n` +
      `• "Show me critical AOGs"\n\n` +
      `⚡ **Parts & Availability:**\n` +
      `• "What's the fastest alternate part for D-AIKL?"\n` +
      `• "Check stock for ADIRU-3000"\n\n` +
      `📊 **Performance:**\n` +
      `• "Which vendor has the best on-time record?"\n` +
      `• "Show me current status overview"\n\n` +
      `📦 **Tracking:**\n` +
      `• "Where are my active shipments?"\n` +
      `• "Track order ORD-2024-001"\n\n` +
      `Just ask naturally - I understand AOG operations!`;
  }

  // Default response
  return `I can help you with AOG operations! Try asking:\n\n` +
    `• "What's blocking [tail number]?"\n` +
    `• "Fastest part for [aircraft]?"\n` +
    `• "Show status overview"\n` +
    `• "Track my shipments"\n` +
    `• "Check vendor performance"\n\n` +
    `Currently monitoring **${ctx.stats.activeAOGs} active AOGs** with **${ctx.stats.criticalCount} critical**.`;
};

export const generateResponse = (query: string): string => {
  // Simulate slight delay for realism
  return analyzeQuery(query);
};

export const getSuggestedQuestions = (): string[] => {
  const ctx = getContext();
  const criticalAOG = ctx.aogRequests.find(r => r.priority === 'critical');
  
  return [
    criticalAOG ? `What's blocking ${criticalAOG.tailNumber}?` : 'Show critical AOGs',
    'What vendor has the best on-time record?',
    'Show me current status overview',
    'Track active shipments',
  ];
};
