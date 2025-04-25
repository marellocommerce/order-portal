'use client';

import { useRouter } from 'next/navigation';
import { LogOutIcon } from 'lucide-react';

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });

      // Redirect to login after logout
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <button onClick={handleLogout} className="flex items-center gap-x-2 font-medium text-red-500">
      <LogOutIcon className="h-5 w-5" />
      Sign out
    </button>
  );
}
