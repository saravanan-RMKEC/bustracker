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
  const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
  const tab = searchParams.get('tab');

  const isAdmin = pathname.startsWith("/admin");
  const navItems = isAdmin ? adminNav : parentNav;

  const checkActive = (href: string) => {
    if (href.includes('?tab=')) {
        const [path, query] = href.split('?tab=');
        return pathname === path && tab === query;
    }
    if (href.includes('#')) {
        return pathname === href.split('#')[0];
    }
    return pathname === href && !tab;
  };

  return (
    <SidebarMenu>
      {navItems.map((item) => (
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
      ))}
    </SidebarMenu>
  );
}
