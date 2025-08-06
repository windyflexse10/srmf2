
'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, getDocs, collection, query, where, addDoc } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { AlertTriangle, Loader2 } from 'lucide-react';
import { adminLogin } from '@/app/auth/actions';


export function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchError = searchParams.get('error');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(searchError);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    // Enforce company domain restriction
    if (!email.endsWith('@windyflexsecurity.in')) {
      setError('Invalid email domain. Only @windyflexsecurity.in addresses are allowed for admin access.');
      setIsLoading(false);
      return;
    }

    try {
      // In a real custom JWT implementation, this would call our backend.
      // For now, we simulate success by using Firebase Auth and redirecting.
      await signInWithEmailAndPassword(auth, email, password);
      
      // On successful login, we'd get a JWT and store it.
      // Then the middleware would handle redirection.
      router.push('/dashboard');

    } catch (err: any) {
        if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
            setError('Invalid email or password. Please try again.');
        } else if (err.code === 'auth/invalid-email') {
            setError('Please enter a valid email address.');
        }
        else {
            setError('An unexpected error occurred. Please try again later.');
        }
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Admin Login</CardTitle>
        <CardDescription>
          Enter your company credentials to access the admin dashboard.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleLogin} className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="admin@windyflexsecurity.in"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Login
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}


export function CreateAdminForm() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    
    const handleCreateAdmin = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            // Step 1: Check if any admin user already exists
            const usersRef = collection(db, 'users');
            const q = query(usersRef, where('role', '==', 'admin'));
            const querySnapshot = await getDocs(q);

            if (!querySnapshot.empty) {
                setError('An admin account already exists. This form can only be used for initial setup.');
                setIsLoading(false);
                return;
            }

            // Step 2: Create the user in Firebase Auth
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Step 3: Add user information with 'admin' role to Firestore
            await addDoc(collection(db, 'users'), {
                uid: user.uid,
                email: user.email,
                role: 'admin',
                createdAt: new Date(),
            });

            setIsSuccess(true);
            setTimeout(() => router.push('/auth/admin-login'), 3000);

        } catch (err: any) {
             if (err.code === 'auth/email-already-in-use') {
                setError('This email address is already in use.');
            } else if (err.code === 'auth/weak-password') {
                setError('The password is too weak. Please use at least 6 characters.');
            } else {
                setError('An unexpected error occurred. Please try again.');
                console.error(err);
            }
        } finally {
            setIsLoading(false);
        }
    };
    
    if (isSuccess) {
        return (
            <Alert variant="default">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Success!</AlertTitle>
                <AlertDescription>
                    Admin account created successfully. You will be redirected to the login page shortly.
                </AlertDescription>
            </Alert>
        )
    }

    return (
        <Card>
            <CardHeader>
                <CardDescription>
                    Use this form to create the primary administrator account. This can only be done once.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleCreateAdmin} className="space-y-4">
                    {error && (
                        <Alert variant="destructive">
                            <AlertTriangle className="h-4 w-4" />
                            <AlertTitle>Error</AlertTitle>
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    )}
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="admin@example.com"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={isLoading}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            name="password"
                            type="password"
                            required
                            minLength={6}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={isLoading}
                        />
                    </div>
                    <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Create Admin Account'}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}

// You might have a separate form for client login
export function ClientLoginForm() {
    // ... implementation for client login
    return <div>Client Login Form</div>
}
