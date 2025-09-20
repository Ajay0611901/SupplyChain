'use client';

import Link from 'next/link';
import {
  Bell,
  Search,
  Users,
  BrainCircuit,
  Truck,
  LayoutDashboard,
  FileText,
  Home,
} from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Icons } from '../icons';
import { SidebarTrigger, useSidebar } from '../ui/sidebar';
import { cn } from '@/lib/utils';

const notifications = [
  {
    title: 'Cyclone Alert: Chennai Port',
    description:
      'Shipments may be delayed by up to 5 days. Consider rerouting.',
    time: '15m ago',
  },
  {
    title: 'Supplier Update: Chip shortage',
    description:
      'Taiwan supplier reports production slowdown. Alternate sources suggested.',
    time: '2h ago',
  },
  {
    title: 'Shipment Delivered: SHP-003',
    description: 'Battery cells arrived at Berlin facility.',
    time: '1d ago',
  },
];

export function SiteHeader() {
  const { state } = useSidebar();

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-lg sm:px-6">
      <div className="flex items-center gap-2">
         <SidebarTrigger className="sm:hidden" />
          <Link
            href="/"
            className={cn(
                "group flex h-10 shrink-0 items-center justify-center gap-2 text-lg font-semibold md:text-base",
                "transition-all duration-300 ease-in-out",
                "opacity-0 group-data-[state=expanded]/sidebar-wrapper:sm:opacity-100 group-data-[state=collapsed]/sidebar-wrapper:sm:opacity-0 sm:-translate-x-14"
            )}
            >
            <Icons.logo className="h-6 w-auto text-foreground" />
            <span className="sr-only">SupplyChain AI</span>
          </Link>
      </div>

       <div className="hidden items-center gap-2 sm:flex">
        <Sheet>
          <SheetTrigger asChild>
            <SidebarTrigger variant="ghost" size="icon" className="hidden" />
          </SheetTrigger>
          <SheetContent side="left" className="sm:max-w-xs">
            <nav className="grid gap-6 text-lg font-medium">
              <Link
                href="/"
                className="group flex h-10 shrink-0 items-center justify-center gap-2 text-lg font-semibold md:text-base"
              >
                <Icons.logo className="h-6 w-auto text-foreground" />
                <span className="sr-only">SupplyChain AI</span>
              </Link>
              <Link
                href="/"
                className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
              >
                <Home className="h-5 w-5" />
                Dashboard
              </Link>
              <Link
                href="/scenario-simulation"
                className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
              >
                <BrainCircuit className="h-5 w-5" />
                Simulation
              </Link>
              <Link
                href="/shipment-tracking"
                className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
              >
                <Truck className="h-5 w-5" />
                Tracking
              </Link>
              <Link
                href="/alternate-suppliers"
                className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
              >
                <Users className="h-5 w-5" />
                Suppliers
              </Link>
               <Link
                href="/smart-contracts"
                className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
              >
                <FileText className="h-5 w-5" />
                Contracts
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>

      <div className="relative ml-auto flex-1 md:grow-0">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search..."
          className="w-full rounded-lg bg-card pl-8 md:w-[200px] lg:w-[336px]"
        />
      </div>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="icon" className="relative">
            <Bell className="h-4 w-4" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            <span className="sr-only">Toggle notifications</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80 p-0" align="end">
          <Card>
            <CardHeader className="p-4">
              <CardTitle className="text-base">Notifications</CardTitle>
              <CardDescription className="text-xs">
                You have {notifications.length} unread messages.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="flex flex-col gap-3 p-4 border-t max-h-80 overflow-y-auto">
                {notifications.map((notification, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-lg p-2 -m-2 hover:bg-muted"
                  >
                    <div className="bg-primary/10 p-2 rounded-full">
                      <Bell className="h-4 w-4 text-primary" />
                    </div>
                    <div className="grid gap-1">
                      <p className="text-xs font-medium leading-none">
                        {notification.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {notification.description}
                      </p>
                      <p className="text-xs text-muted-foreground/70">
                        {notification.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </PopoverContent>
      </Popover>
    </header>
  );
}
