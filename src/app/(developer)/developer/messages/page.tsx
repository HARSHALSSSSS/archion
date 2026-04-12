'use client';

import { useAuth } from '@/lib/auth';
import { useState, useEffect } from 'react';

export default function DeveloperMessagesPage() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<{ id: string; participants: { user: { name: string } }[]; lastMessage: string; updatedAt: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    fetch(`/api/conversations?userId=${user.id}`)
      .then(r => r.ok ? r.json() : [])
      .then(d => setConversations(Array.isArray(d) ? d : []))
      .finally(() => setLoading(false));
  }, [user]);

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="animate-pulse h-7 w-32 rounded bg-white/[0.06]" />
        <div className="space-y-2">{[0,1,2].map(i => <div key={i} className="h-16 bg-[#111111] border border-white/[0.10] rounded-xl animate-pulse" />)}</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-[22px] font-light text-white tracking-[-0.02em]">Messages</h1>
      {conversations.length ? (
        <div className="bg-[#111111] border border-white/[0.10] rounded-xl overflow-hidden">
          {conversations.map(c => (
            <div key={c.id} className="flex items-center gap-4 px-5 py-4 border-b border-white/[0.12] last:border-0 hover:bg-white/[0.02] transition-colors cursor-pointer">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.06] text-[11px] text-white/60 font-semibold">
                {c.participants?.[0]?.user?.name?.charAt(0) || '?'}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] text-white/85 font-medium truncate">{c.participants?.map(p => p.user?.name).join(', ') || 'Conversation'}</p>
                <p className="text-[11px] text-white/45 truncate">{c.lastMessage || 'No messages yet'}</p>
              </div>
              <span className="text-[10px] text-white/30 font-mono shrink-0">{new Date(c.updatedAt).toLocaleDateString()}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-12 text-center">
          <p className="text-white/40 text-sm">No conversations yet. Start by contacting an architect.</p>
        </div>
      )}
    </div>
  );
}
