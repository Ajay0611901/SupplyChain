'use client';

import { SidebarProvider } from '@/components/ui/sidebar';
import { SiteSidebar } from '@/components/layout/site-sidebar';
import { SiteHeader } from '@/components/layout/site-header';

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="relative flex min-h-screen w-full">
        <SiteSidebar />
        <div className="flex flex-1 flex-col">
          <SiteHeader />
          <main className="px-8 py-6">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
