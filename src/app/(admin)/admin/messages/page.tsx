'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { formatDistanceToNow } from 'date-fns';

export default function AdminMessagesPage() {
  const { user, loading: authLoading } = useAuth();
  const [conversations, setConversations] = useState<Array<{ id: string; title: string | null; type: string; updatedAt: string; participants: Array<{ user: { name: string } }> }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    fetch(`/api/conversations?userId=${user.id}`)
      .then(r => {
        if (!r.ok) throw new Error('Failed to load conversations');
        return r.json();
      })
      .then(data => { if (Array.isArray(data)) setConversations(data); })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [user]);

  if (authLoading || loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="h-6 w-6 border-2 border-white/10 border-t-[#EBFA13] rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="text-center space-y-3">
          <p className="text-white/40 text-sm">{error}</p>
          <button onClick={() => window.location.reload()} className="text-[#EBFA13] text-sm hover:underline">Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-2">Admin</p>
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-white">Messages</h1>
        <p className="text-[13px] text-white/30 mt-1">Platform conversations and support threads</p>
      </div>

      {conversations.length === 0 ? (
        <div className="rounded-xl border border-white/[0.06] bg-[#111111] p-12 text-center">
          <p className="text-white/30 text-[14px] mb-2">No conversations yet</p>
          <p className="text-white/20 text-[12px]">Messages will appear here when users start conversations.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {conversations.map((conv) => (
            <div key={conv.id} className="rounded-xl border border-white/[0.06] bg-[#111111] p-5 flex items-center justify-between hover:bg-white/[0.02] transition-colors cursor-pointer">
              <div>
                <p className="text-[14px] font-medium text-white">{conv.title || conv.participants?.map(p => p.user.name).join(', ') || 'Conversation'}</p>
                <p className="text-[11px] text-white/25 mt-0.5 capitalize">{conv.type}</p>
              </div>
              <span className="text-[11px] text-white/20">{formatDistanceToNow(new Date(conv.updatedAt), { addSuffix: true })}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
