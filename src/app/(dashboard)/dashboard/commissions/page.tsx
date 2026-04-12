'use client';

import { useAuth } from '@/lib/auth';
import CommissionDetail from '@/components/commissions/commission-detail';

export default function ArchitectCommissionsPage() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <svg className="h-6 w-6 animate-spin text-white/60" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" className="opacity-20" />
          <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-[13px] text-white/50">Please sign in to view commissions.</p>
      </div>
    );
  }

  return <CommissionDetail userId={user.id} userRole="architect" />;
}
