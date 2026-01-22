export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "general" | "aog" | "quotes" | "orders" | "technical";
}

export interface SupportTicket {
  id: string;
  subject: string;
  description: string;
  status: "open" | "in-progress" | "resolved" | "closed";
  priority: "low" | "medium" | "high";
  createdAt: string;
  updatedAt: string;
}

export interface ContactInfo {
  type: string;
  value: string;
  hours: string;
}

export const faqItems: FAQItem[] = [
  {
    id: "1",
    question: "How do I respond to an AOG request?",
    answer: "Navigate to the AOG Dashboard, find the request you want to respond to, and click 'Accept' to be taken to the Quote Submission page. Fill in your pricing and availability details, then submit your quote.",
    category: "aog"
  },
  {
    id: "2",
    question: "What do the priority levels mean?",
    answer: "Critical: Aircraft cannot fly, immediate response needed (< 2 hours). Urgent: Flight delays imminent (< 6 hours). High: Scheduled maintenance affected (< 24 hours). Medium: Non-critical but time-sensitive.",
    category: "aog"
  },
  {
    id: "3",
    question: "How do I update my parts inventory?",
    answer: "Go to Parts Inventory, use the search to find the part, then click on the part to edit its stock levels, pricing, and location information.",
    category: "general"
  },
  {
    id: "4",
    question: "Can I withdraw a submitted quote?",
    answer: "Yes, go to Quote Submission page, find your pending quote, and click 'Withdraw'. Note that withdrawing quotes frequently may affect your supplier rating.",
    category: "quotes"
  },
  {
    id: "5",
    question: "How is shipping calculated?",
    answer: "Shipping costs depend on the selected shipping method (Next Flight Out, Same Day, Standard), origin/destination, package dimensions, and weight. You can customize shipping in your quote.",
    category: "orders"
  },
  {
    id: "6",
    question: "How do I integrate with my existing systems?",
    answer: "Navigate to Settings > API Keys to generate API credentials. Our REST API documentation provides endpoints for inventory sync, order management, and real-time notifications.",
    category: "technical"
  },
  {
    id: "7",
    question: "What file formats are supported for bulk inventory upload?",
    answer: "We support CSV, Excel (.xlsx), and XML formats. Download our template from the Parts Inventory page for the correct format structure.",
    category: "technical"
  },
  {
    id: "8",
    question: "How do I track my order shipments?",
    answer: "Go to Order Tracking to see all your active orders. Click on any order to view detailed tracking information including carrier updates and estimated delivery times.",
    category: "orders"
  },
];

export const supportTickets: SupportTicket[] = [
  {
    id: "TKT-001",
    subject: "API Integration Issue",
    description: "Having trouble connecting inventory sync API with our ERP system.",
    status: "in-progress",
    priority: "high",
    createdAt: "2024-01-18",
    updatedAt: "2024-01-19"
  },
  {
    id: "TKT-002",
    subject: "Quote submission timeout",
    description: "Receiving timeout errors when submitting quotes during peak hours.",
    status: "resolved",
    priority: "medium",
    createdAt: "2024-01-15",
    updatedAt: "2024-01-17"
  },
];

export const contactInfo: ContactInfo[] = [
  { type: "24/7 AOG Hotline", value: "+1 (800) AOG-HELP", hours: "24/7" },
  { type: "General Support", value: "support@aogops.com", hours: "Mon-Fri 8AM-6PM EST" },
  { type: "Technical Support", value: "tech@aogops.com", hours: "Mon-Fri 9AM-5PM EST" },
  { type: "Sales Inquiries", value: "sales@aogops.com", hours: "Mon-Fri 9AM-5PM EST" },
];
