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
  useSidebar,
} from '@/components/ui/sidebar';
import {
  Home,
  BrainCircuit,
  Truck,
  Users,
  Settings,
  CircleHelp,
  FileText,
} from 'lucide-react';
import { Icons } from '@/components/icons';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const menuItems = [
  {
    href: '/',
    icon: Home,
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

const MenuItem = ({ icon: Icon, text, isExpanded, href, isActive }) => {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        isActive={isActive}
        tooltip={{ children: text }}
        className="justify-center"
      >
        <Link href={href}>
          <Icon />
          <span
            className={`ml-4 transition-opacity duration-300 ${
              isExpanded ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {text}
          </span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
};


export function SiteSidebar() {
  const pathname = usePathname();
  const { open: isExpanded, setOpen } = useSidebar();

  return (
    <div
      className={`relative bg-sidebar text-sidebar-foreground transition-all duration-300 ease-in-out ${
        isExpanded ? 'w-64' : 'w-20'
      }`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
        <SidebarHeader className="h-14 flex items-center justify-center p-2">
            <h1 className="text-2xl font-bold text-center">
            {isExpanded ? (
                <Icons.logo className="h-6 w-auto text-sidebar-foreground" />
            ) : (
                <Icons.logo className="h-6 w-auto text-sidebar-foreground" />
            )}
            </h1>
      </SidebarHeader>
      <SidebarContent className="flex-1">
        <SidebarMenu>
          {menuItems.map((item) => (
            <MenuItem 
                key={item.href}
                href={item.href}
                icon={item.icon} 
                text={item.label}
                isExpanded={isExpanded}
                isActive={pathname === item.href}
            />
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="mt-auto">
        <SidebarMenu>
            <MenuItem 
                href="#"
                icon={CircleHelp} 
                text="Help"
                isExpanded={isExpanded}
                isActive={false}
            />
            <MenuItem 
                href="#"
                icon={Settings} 
                text="Settings"
                isExpanded={isExpanded}
                isActive={false}
            />
        </SidebarMenu>
        <div className="flex items-center gap-3 p-3 border-t border-sidebar-border">
          <Avatar className="h-9 w-9">
            <AvatarImage src="https://picsum.photos/seed/1/100/100" data-ai-hint="person face" />
            <AvatarFallback>AD</AvatarFallback>
          </Avatar>
           <div className={`
              flex flex-col
              transition-opacity duration-300 
              ${isExpanded ? 'opacity-100' : 'opacity-0'}
            `}>
            <span className="text-sm font-medium text-sidebar-foreground">
              Alex Duran
            </span>
            <span className="text-xs text-sidebar-foreground/70">
              alex.duran@acme.com
            </span>
          </div>
        </div>
      </SidebarFooter>
    </div>
  );
}
