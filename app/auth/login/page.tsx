
import { AdminLoginForm } from '@/components/auth-components';
import { ShieldCheck } from 'lucide-react';
import Image from 'next/image';

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
          </div>
          <h1 className="text-3xl font-bold text-foreground">SRMF - Admin</h1>
          <p className="text-muted-foreground">
            Authorized Administrator Access
          </p>
        </div>
        <AdminLoginForm />
      </div>
    </div>
  );
}
