import { cn } from "../../lib/utils";
import { NavLink } from "../NavLink";
import { 
  LayoutDashboard, 
  FileText, 
  Package, 
  Users, 
  Building2, 
  TrendingUp, 
  Settings,
  MessageSquare,
  ShoppingCart,
  Plane,
  Sparkles
} from "lucide-react";
import buttonImage from '../../assets/images/aeroxiq.png';

interface NavItem {
  label: string;
  icon: React.ElementType;
  href: string;
  badge?: number;
}

const navItems: NavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/rfqs" },
  { label: "AI Assistant", icon: Sparkles, href: "/rfqs/ai-assistant", badge: 4 },
  { label: "RFQ Inbox", icon: FileText, href: "/rfqs/rfq", badge: 12 },
  { label: "Inventory", icon: Package, href: "/rfqs/inventory" },
  { label: "Quotes", icon: MessageSquare, href: "/rfqs/quotes", badge: 3 },
  { label: "Orders", icon: ShoppingCart, href: "/rfqs/orders" },
  { label: "Vendors", icon: Building2, href: "/rfqs/vendors" },
  { label: "Customers", icon: Users, href: "/rfqs/customers" },
  { label: "Analytics", icon: TrendingUp, href: "/rfqs/analytics" },
];

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-sidebar-border bg-sidebar">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg  glow-primary">
            {/* <Plane className="h-5 w-5 text-primary-foreground" /> */}
             <img
              src={buttonImage}
              alt="Button"
              className="h-14 w-14 object-contain"
            />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground">AeroXIQ</h1>
            <p className="text-xs text-muted-foreground">Parts & RFQ Platform</p>
          </div>
        </div>

        {/* AI Assistant Banner */}
        <div className="mx-4 mt-4 rounded-lg bg-gradient-to-r from-primary/20 to-accent/10 p-3 border border-primary/20">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">AI Assistant</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">Auto-matching 4 RFQs</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === "/rfqs"}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
              activeClassName="bg-sidebar-accent text-sidebar-accent-foreground"
            >
              <item.icon className="h-5 w-5" />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-semibold bg-accent/20 text-accent">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Settings */}
        <div className="border-t border-sidebar-border p-3">
          <NavLink
            to="/rfqs/settings"
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent/50"
            activeClassName="bg-sidebar-accent text-sidebar-accent-foreground"
          >
            <Settings className="h-5 w-5" />
            <span>Settings</span>
          </NavLink>
        </div>

        {/* User */}
        {/* <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-foreground">
              JD
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">John Doe</p>
              <p className="text-xs text-muted-foreground">Admin</p>
            </div>
          </div>
        </div> */}
      </div>
    </aside>
  );
}
