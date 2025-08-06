import { AppSidebar, AppSidebarTrigger } from '@/components/app-sidebar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
        <AppSidebar />
        <SidebarInset className="p-4 pt-6 md:p-8 md:pt-6">
            <header className="flex items-center gap-4 mb-6 md:hidden">
              <AppSidebarTrigger />
              <h1 className="text-lg font-semibold">SRMF</h1>
            </header>
            {children}
        </SidebarInset>
    </SidebarProvider>
  );
}
