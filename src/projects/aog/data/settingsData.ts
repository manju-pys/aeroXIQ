export interface UserProfile {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  address: string;
  timezone: string;
}

export interface NotificationSetting {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
  category: "aog" | "quotes" | "orders" | "system";
}

export interface ApiKey {
  id: string;
  name: string;
  key: string;
  createdAt: string;
  lastUsed: string;
  status: "active" | "revoked";
}

export const defaultUserProfile: UserProfile = {
  id: "1",
  companyName: "AeroSpares Inc.",
  contactName: "John Mitchell",
  email: "operations@aerospares.com",
  phone: "+1 (555) 234-5678",
  address: "1234 Aviation Blvd, Miami, FL 33142",
  timezone: "America/New_York",
};

export const defaultNotificationSettings: NotificationSetting[] = [
  { id: "1", label: "Critical AOG Alerts", description: "Immediate notifications for critical priority requests", enabled: true, category: "aog" },
  { id: "2", label: "New AOG Requests", description: "Notifications when new requests match your inventory", enabled: true, category: "aog" },
  { id: "3", label: "Quote Accepted", description: "Notifications when your quotes are accepted", enabled: true, category: "quotes" },
  { id: "4", label: "Quote Declined", description: "Notifications when quotes are declined", enabled: false, category: "quotes" },
  { id: "5", label: "Order Status Updates", description: "Updates on shipment and delivery status", enabled: true, category: "orders" },
  { id: "6", label: "Delivery Confirmations", description: "Confirmation when parts are delivered", enabled: true, category: "orders" },
  { id: "7", label: "System Maintenance", description: "Scheduled maintenance notifications", enabled: false, category: "system" },
  { id: "8", label: "Feature Updates", description: "New feature and improvement announcements", enabled: true, category: "system" },
];

export const defaultApiKeys: ApiKey[] = [
  { id: "1", name: "Production API", key: "ask_prod_xxxxxxxxxxxxxxxx", createdAt: "2024-01-15", lastUsed: "2024-01-20", status: "active" },
  { id: "2", name: "Testing API", key: "ask_test_xxxxxxxxxxxxxxxx", createdAt: "2024-01-10", lastUsed: "2024-01-18", status: "active" },
  { id: "3", name: "Legacy Integration", key: "ask_leg_xxxxxxxxxxxxxxxxx", createdAt: "2023-06-01", lastUsed: "2023-12-01", status: "revoked" },
];

export const timezones = [
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "Europe/London",
  "Europe/Paris",
  "Asia/Tokyo",
  "Asia/Singapore",
  "Australia/Sydney",
];
