'use client';

import { Sidebar, SidebarInset } from '@/components/ui/sidebar';
import AppSidebar from './app-sidebar';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Sidebar collapsible="icon">
        <AppSidebar />
      </Sidebar>
      <SidebarInset>
        <div className="min-h-screen">{children}</div>
      </SidebarInset>
    </>
  );
}
