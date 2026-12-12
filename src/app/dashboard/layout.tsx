import React from 'react';
import { redirect } from 'next/navigation';
import { getCurrentExecutive } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const executive = await getCurrentExecutive();
  if (!executive) {
    redirect('/login');
  }

  return <>{children}</>;
}
