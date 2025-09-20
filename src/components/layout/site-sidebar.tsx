'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  BrainCircuit,
  Truck,
  Users,
  Settings,
  CircleHelp,
  FileText,
} from 'lucide-react';
import { Icons } from '@/components/icons';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const menuItems = [
  {
    href: '/',
    icon: LayoutDashboard,
    label: 'Dashboard',
  },
  {
    href: '/scenario-simulation',
    icon: BrainCircuit,
    label: 'Simulation',
  },
  {
    href: '/shipment-tracking',
    icon: Truck,
    label: 'Tracking',
  },
  {
    href: '/alternate-suppliers',
    icon: Users,
    label: 'Suppliers',
  },
  {
    href: '/smart-contracts',
    icon: FileText,
    label: 'Contracts',
  },
];

export function SiteSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar
      className="hidden border-r sm:flex"
      collapsible="icon"
      variant="sidebar"
    >
      <SidebarHeader className="h-14 items-center justify-center p-2">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Icons.logo className="h-6 w-auto text-sidebar-foreground" />
        </Link>
      </SidebarHeader>
      <SidebarContent className="flex-1">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{ children: item.label }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="mt-auto">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip={{ children: 'Help' }}>
              <Link href="#">
                <CircleHelp />
                <span>Help</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip={{ children: 'Settings' }}>
              <Link href="#">
                <Settings />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="flex items-center gap-2 p-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src="https://picsum.photos/seed/1/100/100" data-ai-hint="person face" />
            <AvatarFallback>AD</AvatarFallback>
          </Avatar>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-medium text-sidebar-foreground">
              Alex Duran
            </span>
            <span className="text-xs text-sidebar-foreground/70">
              alex.duran@acme.com
            </span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
