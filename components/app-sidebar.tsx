
'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Bug, FileText, LayoutDashboard, ScanLine, Settings, ShieldCheck, Target, LogOut, FileSignature, Users, History } from 'lucide-react';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { auth } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import { ThemeToggle } from './theme-toggle';

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, tooltip: 'Dashboard' },
  { href: '/clients', label: 'Clients', icon: Users, tooltip: 'Client Management'},
  { href: '/assets', label: 'Assets', icon: Target, tooltip: 'Asset Management' },
  { href: '/scanning', label: 'Scanning', icon: ScanLine, tooltip: 'Vulnerability Scanning' },
  { href: '/incidents', label: 'Incidents', icon: Bug, tooltip: 'Incident Management' },
  { href: '/reports', label: 'AI Summary', icon: FileText, tooltip: 'AI Summary Generation' },
  { href: '/reporting', label: 'Reporting', icon: FileSignature, tooltip: 'PDF Report Generation' },
];

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
        await auth.signOut();
        router.push('/auth/admin-login');
        toast({
            title: 'Logged Out',
            description: 'You have been successfully logged out.',
        });
    } catch (error) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Failed to log out. Please try again.',
        });
    }
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
          </div>
          <span className="text-lg font-semibold text-foreground group-data-[collapsible=icon]:hidden">SRMF</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {links.map((link) => (
            <SidebarMenuItem key={link.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(link.href)}
                tooltip={link.tooltip}
              >
                <Link href={link.href}>
                  <link.icon className="h-4 w-4" />
                  <span>{link.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarSeparator />
         <div className="p-2 text-center text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
            <p>&copy; {new Date().getFullYear()} WindyFlex Security</p>
        </div>
        <SidebarSeparator />
        <SidebarMenu>
            <SidebarMenuItem>
                <ThemeToggle />
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.startsWith('/audit-log')} tooltip="Audit Log">
                    <Link href="/audit-log">
                        <History className="h-4 w-4" />
                        <span>Audit Log</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.startsWith('/settings')} tooltip="Settings">
                    <Link href="/settings">
                        <Settings className="h-4 w-4" />
                        <span>Settings</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <SidebarMenuButton onClick={handleLogout} tooltip="Logout">
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

export function AppSidebarTrigger() {
    return <SidebarTrigger />;
}
