
import { CreateAdminForm } from '@/components/auth-components';
import { ShieldCheck } from 'lucide-react';

export default function CreateAdminPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center">
           <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary">
            <ShieldCheck className="h-10 w-10 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">Create Initial Admin</h1>
          <p className="text-muted-foreground text-center">
            This page is for creating the first super-administrator account.
          </p>
        </div>
        <CreateAdminForm />
      </div>
    </div>
  );
}
