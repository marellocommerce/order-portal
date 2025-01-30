'use client'; // Required to run client-side code in App Router

import { useEffect } from 'react';
import { useRouter } from 'next/navigation'; // For routing in App Router

export default function Loading() {
  const router = useRouter();

  useEffect(() => {
    const fetchToken = async () => {
      try {
        const response = await fetch('/api/auth/token', {
          method: 'POST'
        });

        if (!response.ok) throw new Error('Failed to fetch token');

        const data = await response.json();

        if (data.access_token) {
          // Redirect to the home page or intended route
          router.replace('/');
        }
      } catch (error) {
        console.error('Error fetching token:', error);
        router.replace('/error'); // Redirect to an error page if needed
      }
    };

    fetchToken();
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <h1 className="text-xl font-bold">Loading...</h1>
      {/* Optionally, add a spinner */}
    </div>
  );
}
