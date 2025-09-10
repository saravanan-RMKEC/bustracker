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

    if (queryString) {
      const hrefTab = new URLSearchParams(queryString).get('tab');
      return hrefTab === currentTab;
    }

    // This handles the main '/admin' link, which should only be active if no tab is selected.
    // The default tab is 'fleet', so we check against that.
    return !currentTab || currentTab === 'fleet' && href === '/admin?tab=fleet' || !currentTab && href === '/admin';
  };
  
   const checkDashboardActive = () => {
    // The main dashboard is active if we are on /admin and there's no tab, or if the tab is 'fleet'.
    // The link for "Dashboard" in adminNav is just "/admin".
    if (pathname !== '/admin') return false;
    return !currentTab;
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
