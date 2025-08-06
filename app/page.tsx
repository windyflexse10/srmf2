
import { redirect } from 'next/navigation';

export default function Home() {
  // For now, we will redirect to the login page.
  // In a real app with auth, you would check for a session here.
  redirect('/auth/admin-login');
}
