import { Sidebar,SidebarContent,SidebarGroup,SidebarGroupContent, SidebarGroupLabel,SidebarHeader,SidebarMenu,SidebarMenuButton,SidebarMenuItem,SidebarFooter} from "../ui/sidebar";

import { NavLink } from "../NavLink";
import {
  AlertTriangle,
  Package,
  FileText,
  Truck,
  BarChart3,
  Settings,
  HelpCircle,
  Plane,
  Globe,
} from "lucide-react";
import buttonImage from '../../assets/images/aeroxiq.png';

const mainNavItems = [
  {
    title: "AOG Dashboard",
    url: "/aog",
    icon: AlertTriangle,
    badge: 7,
  },
  {
    title: "Global Map",
    url: "/aog/map",
    icon: Globe,
    badge: 7,
  },
  {
    title: "Parts Inventory",
    url: "/aog/inventory",
    icon: Package,
  },
  {
    title: "Quote Submission",
    url: "/aog/quotes",
    icon: FileText,
    badge: 4,
  },
  {
    title: "Order Tracking",
    url: "/aog/orders",
    icon: Truck,
    badge: 2,
  },
];

const secondaryNavItems = [
  {
    title: "Analytics",
    url: "/aog/analytics",
    icon: BarChart3,
  },
  {
    title: "Settings",
    url: "/aog/settings",
    icon: Settings,
  },
  {
    title: "Help & Support",
    url: "/aog/help",
    icon: HelpCircle,
  },
];

export function AppSidebar() {
  return (
    <Sidebar className="border-r border-sidebar-border">
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg  flex items-center justify-center">
            {/* <Plane className="h-6 w-6 text-primary-foreground" /> */}
            <img
              src={buttonImage}
              alt="Button"
              className="h-14 w-14 object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg text-sidebar-foreground">AeroXIQ</span>
            <span className="text-xs text-muted-foreground">Parts Supplier Portal</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground px-4">
            Operations
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavItems.map((item) => (
                
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                       end={item.url === "/aog"}
                      className="flex items-center gap-3 px-4 py-2.5 text-sidebar-foreground hover:bg-sidebar-accent rounded-md transition-colors"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                    >
                      <item.icon className="h-5 w-5" />
                      <span className="flex-1">{item.title}</span>
                      {item.badge && (
                        <span className="px-2 py-0.5 text-xs font-semibold bg-primary/20 text-primary rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-6">
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground px-4">
            System
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {secondaryNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      className="flex items-center gap-3 px-4 py-2.5 text-sidebar-foreground hover:bg-sidebar-accent rounded-md transition-colors"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                    >
                      <item.icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* <SidebarFooter className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-sidebar-accent flex items-center justify-center">
            <span className="text-sm font-medium text-sidebar-foreground">AS</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-sidebar-foreground">AeroSpares Inc.</span>
            <span className="text-xs text-muted-foreground">Premium Supplier</span>
          </div>
        </div>
      </SidebarFooter> */}
    </Sidebar>
  );
}
