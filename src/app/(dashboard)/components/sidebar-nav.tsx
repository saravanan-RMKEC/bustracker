
"use client";

import { usePathname } from "next/navigation";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Map,
  Users,
  UserCheck,
  GitMerge,
  Settings,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";


const parentNav = [
  { name: "Dashboard", href: "/parent", icon: LayoutDashboard },
  { name: "Live Map", href: "/parent#map", icon: Map },
  { name: "Attendance", href: "/parent#attendance", icon: UserCheck },
];

const adminNav = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Route Assignment", href: "/admin?tab=assignment", icon: GitMerge },
  { name: "Driver Management", href: "/admin?tab=drivers", icon: Users },
  { name: "Fleet Overview", href: "/admin?tab=fleet", icon: Map },
  { name: "Settings", href: "/admin/settings", icon: Settings, disabled: true },
];

export default function SidebarNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab");

  const isAdmin = pathname.startsWith("/admin");
  const navItems = isAdmin ? adminNav : parentNav;

  const checkActive = (href: string) => {
    const [path, queryString] = href.split('?');
    if (pathname !== path) {
      return false;
    }

    // For admin, handle default tab vs specific tabs
    if(isAdmin) {
      const hrefTab = queryString ? new URLSearchParams(queryString).get('tab') : null;
      const defaultTab = 'fleet';
      
      // The main "Dashboard" link (/admin) is active if currentTab is null OR 'fleet'
      if (href === '/admin') {
        return !currentTab || currentTab === defaultTab;
      }
      
      // A specific tab link is active if its tab matches the currentTab
      if (hrefTab) {
        return hrefTab === currentTab;
      }
    }

    // Default behavior for other paths
    return pathname === href;
  };
  
   const checkDashboardActive = () => {
    // The main dashboard is active if we are on /admin and there's no tab, or if the tab is 'fleet'.
    if (pathname !== '/admin') return false;
    return !currentTab || currentTab === 'fleet';
  };


  return (
    <SidebarMenu>
      {navItems.map((item) => {
         // Special handling for the main admin dashboard link
         if (isAdmin && item.name === 'Dashboard') {
            return (
              <SidebarMenuItem key={item.name}>
                <SidebarMenuButton
                  asChild
                  isActive={checkDashboardActive()}
                  disabled={item.disabled}
                  tooltip={item.name}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.name}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
        }
        
        // Special handling for Fleet Overview link to also be active for default dashboard
        if (isAdmin && item.href === '/admin?tab=fleet') {
          return (
            <SidebarMenuItem key={item.name}>
              <SidebarMenuButton
                  asChild
                  isActive={currentTab === 'fleet' || !currentTab && pathname === '/admin'}
                  disabled={item.disabled}
                  tooltip={item.name}
              >
                  <Link href={item.href}>
                  <item.icon />
                  <span>{item.name}</span>
                  </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )
        }

        return (
            <SidebarMenuItem key={item.name}>
            <SidebarMenuButton
                asChild
                isActive={checkActive(item.href)}
                disabled={item.disabled}
                tooltip={item.name}
            >
                <Link href={item.href}>
                <item.icon />
                <span>{item.name}</span>
                </Link>
            </SidebarMenuButton>
            </SidebarMenuItem>
        )
    })}
    </SidebarMenu>
  );
}
