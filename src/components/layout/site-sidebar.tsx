'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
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

const topMenuItems = [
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

const bottomMenuItems = [
    {
        href: '#',
        icon: CircleHelp,
        label: 'Help',
    },
    {
        href: '#',
        icon: Settings,
        label: 'Settings',
    }
]

const MenuItem = ({ icon: Icon, text, isExpanded, href, isActive }) => {
  return (
    <Link href={href} className={`flex items-center p-3 rounded-lg hover:bg-sidebar-accent ${isActive ? 'bg-sidebar-accent' : ''}`}>
      {/* Icon is always visible */}
      <div className="flex-shrink-0 w-6 h-6 text-sidebar-foreground">
        <Icon size={20} />
      </div>
      {/* Text fades in and out */}
      <span
        className={`
          ml-4 whitespace-nowrap text-sidebar-foreground
          transition-opacity duration-200 
          ${isExpanded ? 'opacity-100' : 'opacity-0'}
        `}
      >
        {text}
      </span>
    </Link>
  );
};


export function SiteSidebar() {
  const { open: isExpanded, setOpen } = useSidebar();
  const pathname = usePathname();

  return (
    <div
      className={`
        relative bg-sidebar text-sidebar-foreground 
        transition-all duration-300 ease-in-out
        flex flex-col
        ${isExpanded ? 'w-64' : 'w-20'}
      `}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* Main container for both top and bottom items */}
      <div className="flex flex-col justify-between flex-1 px-2">
        
        {/* Top Section: Title and Main Menu */}
        <div>
          <div className="p-4 h-14 flex items-center justify-center">
            <h1 className="text-xl font-bold whitespace-nowrap text-sidebar-foreground">
              {isExpanded ? <Icons.logo /> : "S"}
            </h1>
          </div>
          <nav className="mt-4 space-y-1">
            {topMenuItems.map((item) => (
                <MenuItem
                    key={item.href}
                    icon={item.icon}
                    text={item.label}
                    isExpanded={isExpanded}
                    href={item.href}
                    isActive={pathname === item.href}
                />
            ))}
          </nav>
        </div>

        {/* Bottom Section: Settings and Profile */}
        <div className="pb-4">
          <nav className="space-y-1">
            {bottomMenuItems.map((item) => (
                <MenuItem
                    key={item.href}
                    icon={item.icon}
                    text={item.label}
                    isExpanded={isExpanded}
                    href={item.href}
                    isActive={pathname === item.href}
                />
            ))}
          </nav>
           <div className="flex items-center gap-3 p-3 mt-2 border-t border-sidebar-border">
            <Avatar className="h-9 w-9">
              <AvatarImage src="https://picsum.photos/seed/1/100/100" data-ai-hint="person face" />
              <AvatarFallback>AD</AvatarFallback>
            </Avatar>
            <div className={`
                flex flex-col
                transition-opacity duration-200 
                ${isExpanded ? 'opacity-100' : 'opacity-0'}
              `}>
              <span className="text-sm font-medium text-sidebar-foreground whitespace-nowrap">
                Alex Duran
              </span>
              <span className="text-xs text-sidebar-foreground/70 whitespace-nowrap">
                alex.duran@acme.com
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}