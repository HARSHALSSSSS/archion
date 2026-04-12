'use client';

import { useAuth } from '@/lib/auth';
import ChatPanel from '@/components/chat/chat-panel';

export default function DashboardMessagesPage() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <svg className="h-5 w-5 animate-spin text-white/50" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" className="opacity-20" />
          <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (!user) return null;

  return <ChatPanel userId={user.id} />;
}
