'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState } from 'react';
import {
  Home,
  BrainCircuit,
  Truck,
  Users,
  Settings,
  FileText,
  LogOut,
  User,
} from 'lucide-react';
import { Icons } from '@/components/icons';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';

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


const MenuItem = ({ icon: Icon, text, href, isActive, open }) => {
  return (
    <Link href={href} className={cn(
        "flex items-center p-3 rounded-lg hover:bg-sidebar-accent",
         isActive && 'bg-sidebar-accent'
      )}>
      <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center text-sidebar-foreground">
        <Icon size={20} />
      </div>
      <span
        className={cn(
          "ml-4 whitespace-nowrap text-sidebar-foreground transition-all duration-200",
           open ? 'opacity-100 w-auto' : 'opacity-0 w-0'
        )}
      >
        {text}
      </span>
    </Link>
  );
};


export function SiteSidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div
      className={cn(
        "hidden sm:flex relative bg-sidebar text-sidebar-foreground transition-all duration-300 ease-in-out flex-col h-screen",
        open ? 'w-64' : 'w-20'
      )}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="flex flex-col justify-between flex-1 px-2">
        
        <div>
          <div className="p-4 h-14 flex items-center justify-center">
            <Link href="/" className={cn("transition-all", open ? "opacity-100" : "opacity-0 w-0")}>
              <Icons.logo />
            </Link>
          </div>
          <nav className="mt-4 space-y-1">
            {topMenuItems.map((item) => (
                <MenuItem
                    key={item.href}
                    icon={item.icon}
                    text={item.label}
                    href={item.href}
                    isActive={pathname === item.href}
                    open={open}
                />
            ))}
          </nav>
        </div>

        <div className="pb-4">
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
               <Button variant="ghost" className="w-full justify-start h-auto flex items-center gap-3 p-3 rounded-none">
                <Avatar className="h-9 w-9">
                  <AvatarImage src="https://picsum.photos/seed/1/40/40" data-ai-hint="person face" />
                  <AvatarFallback>AD</AvatarFallback>
                </Avatar>
                <div className={cn(
                    "flex flex-col items-start transition-all duration-200",
                     open ? "opacity-100 w-auto" : "opacity-0 w-0"
                  )}>
                  <span className="text-sm font-medium text-sidebar-foreground whitespace-nowrap">
                    Alex Duran
                  </span>
                  <span className="text-xs text-sidebar-foreground/70 whitespace-nowrap">
                    alex.duran@acme.com
                  </span>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 mb-2 ml-2" side="top" align="start">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
