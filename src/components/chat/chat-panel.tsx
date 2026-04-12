'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

// ═══════════════════════════════════════════════════
// TYPES
// ═══════════════════════════════════════════════════

interface Participant {
  id: string;
  name: string;
  avatarUrl: string | null;
  role: string;
}

interface LastMessage {
  content: string;
  createdAt: string;
  senderId: string;
}

interface Conversation {
  id: string;
  type: string;
  title: string | null;
  lastMessage: LastMessage | null;
  otherParticipants: Participant[];
  lastReadAt: string | null;
}

interface Message {
  id: string;
  content: string;
  messageType: string;
  createdAt: string;
  sender: Participant;
}

interface ChatPanelProps {
  userId: string;
}

// ═══════════════════════════════════════════════════
// INLINE SVG ICONS
// ═══════════════════════════════════════════════════

function IconSearch() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M9.5 9.5L12.5 12.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function IconSend() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 2L7 9M14 2L10 14L7 9M14 2L2 6L7 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconAttach() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M13.5 7.5l-5.8 5.8a3.2 3.2 0 01-4.5-4.5l5.8-5.8a2.1 2.1 0 013 3L6.2 11.8a1.1 1.1 0 01-1.5-1.5L10 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconPlus() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 2v10M2 7h10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function IconChat() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 6h20v16a2 2 0 01-2 2H12l-4 4v-4H6V6z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M11 13h10M11 17h6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

// ═══════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════

function timeAgo(dateStr: string): string {
  const now = Date.now();
  const then = new Date(dateStr).getTime();
  const diff = Math.max(0, now - then);

  const seconds = Math.floor(diff / 1000);
  if (seconds < 60) return 'now';

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d`;

  const weeks = Math.floor(days / 7);
  if (weeks < 4) return `${weeks}w`;

  const months = Math.floor(days / 30);
  return `${months}mo`;
}

function formatTimestamp(dateStr: string): string {
  const d = new Date(dateStr);
  const now = new Date();
  const isToday =
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate();

  const hours = d.getHours().toString().padStart(2, '0');
  const mins = d.getMinutes().toString().padStart(2, '0');
  const time = `${hours}:${mins}`;

  if (isToday) return time;

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[d.getMonth()]} ${d.getDate()}, ${time}`;
}

function truncate(str: string, maxLen: number): string {
  if (!str) return '';
  return str.length > maxLen ? str.slice(0, maxLen) + '...' : str;
}

function getInitial(name: string): string {
  return (name || 'U').charAt(0).toUpperCase();
}

function roleBadgeStyle(role: string): string {
  switch (role) {
    case 'architect':
      return 'bg-blue-500/20 text-blue-400';
    case 'client':
      return 'bg-[#FFFFFF]/20 text-[#FFFFFF]';
    case 'admin':
      return 'bg-red-500/20 text-red-400';
    case 'juror':
      return 'bg-purple-500/20 text-purple-400';
    default:
      return 'bg-white/10 text-white/60';
  }
}

// ═══════════════════════════════════════════════════
// AVATAR
// ═══════════════════════════════════════════════════

function Avatar({ name, avatarUrl, size = 32 }: { name: string; avatarUrl: string | null; size?: number }) {
  const px = `${size}px`;
  const fontSize = size <= 24 ? '9px' : size <= 32 ? '11px' : '13px';

  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt=""
        style={{ width: px, height: px }}
        className="rounded-full object-cover flex-shrink-0"
      />
    );
  }

  return (
    <div
      style={{ width: px, height: px, fontSize }}
      className="rounded-full bg-white/[0.08] flex items-center justify-center text-white/70 font-semibold flex-shrink-0"
    >
      {getInitial(name)}
    </div>
  );
}

// ═══════════════════════════════════════════════════
// CONVERSATION LIST ITEM
// ═══════════════════════════════════════════════════

function ConversationItem({
  conversation,
  active,
  userId,
  onClick,
}: {
  conversation: Conversation;
  active: boolean;
  userId: string;
  onClick: () => void;
}) {
  const other = conversation.otherParticipants[0];
  const displayName = conversation.title || other?.name || 'Unknown';
  const lastMsg = conversation.lastMessage;

  const hasUnread =
    lastMsg &&
    lastMsg.senderId !== userId &&
    (!conversation.lastReadAt || new Date(lastMsg.createdAt) > new Date(conversation.lastReadAt));

  let preview = '';
  if (lastMsg) {
    const isOwn = lastMsg.senderId === userId;
    preview = isOwn ? `You: ${lastMsg.content}` : lastMsg.content;
  }

  return (
    <button
      onClick={onClick}
      className={`w-full text-left flex items-center gap-3 px-3 py-3 transition-colors relative ${
        active
          ? 'bg-white/[0.04]'
          : 'hover:bg-[#111111]'
      }`}
    >
      {/* Active indicator - lime left border */}
      {active && (
        <div className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#FFFFFF]" />
      )}

      <Avatar name={displayName} avatarUrl={other?.avatarUrl || null} size={36} />

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className={`text-[13px] truncate ${hasUnread ? 'text-white font-medium' : 'text-white/85'}`}>
            {displayName}
          </span>
          {lastMsg && (
            <span className="font-mono text-[10px] text-white/45 flex-shrink-0">
              {timeAgo(lastMsg.createdAt)}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className={`text-[12px] truncate flex-1 ${hasUnread ? 'text-white/70' : 'text-white/45'}`}>
            {truncate(preview, 40) || 'No messages yet'}
          </span>
          {hasUnread && (
            <span className="w-2 h-2 rounded-full bg-[#FFFFFF] flex-shrink-0" />
          )}
        </div>
      </div>
    </button>
  );
}

// ═══════════════════════════════════════════════════
// MESSAGE BUBBLE
// ═══════════════════════════════════════════════════

function MessageBubble({
  message,
  isOwn,
  showHeader,
}: {
  message: Message;
  isOwn: boolean;
  showHeader: boolean;
}) {
  // System messages
  if (message.messageType === 'system') {
    return (
      <div className="flex justify-center py-2">
        <span className="text-white/50 font-mono text-[11px] text-center px-4">
          {message.content}
        </span>
      </div>
    );
  }

  return (
    <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'} ${showHeader ? 'mt-4' : 'mt-0.5'}`}>
      <div className={`flex gap-2.5 max-w-[70%] ${isOwn ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar - only show on first message of a group */}
        <div className="flex-shrink-0 w-6">
          {showHeader && (
            <Avatar name={message.sender.name} avatarUrl={message.sender.avatarUrl} size={24} />
          )}
        </div>

        <div className={`min-w-0 ${isOwn ? 'items-end' : 'items-start'} flex flex-col`}>
          {/* Name + timestamp header */}
          {showHeader && (
            <div className={`flex items-center gap-2 mb-1 ${isOwn ? 'flex-row-reverse' : 'flex-row'}`}>
              <span className="text-[12px] text-white/70 font-medium">
                {isOwn ? 'You' : message.sender.name}
              </span>
              <span className="font-mono text-[10px] text-white/45">
                {formatTimestamp(message.createdAt)}
              </span>
            </div>
          )}

          {/* Message content */}
          <div
            className={`rounded-xl px-3.5 py-2 text-[13px] leading-relaxed break-words ${
              isOwn
                ? 'bg-[#1a1a0d] text-white/90 rounded-tr-sm'
                : 'bg-[#111111] text-white/85 rounded-tl-sm'
            }`}
          >
            {message.content}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// LOADING SKELETONS
// ═══════════════════════════════════════════════════

function ConversationSkeleton() {
  return (
    <div className="flex items-center gap-3 px-3 py-3">
      <div className="w-9 h-9 rounded-full bg-white/[0.06] animate-pulse flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-3 w-24 bg-white/[0.06] rounded animate-pulse" />
        <div className="h-2.5 w-36 bg-white/[0.04] rounded animate-pulse" />
      </div>
    </div>
  );
}

function MessageSkeleton({ align }: { align: 'left' | 'right' }) {
  return (
    <div className={`flex ${align === 'right' ? 'justify-end' : 'justify-start'} mt-3`}>
      <div className={`flex gap-2.5 max-w-[70%] ${align === 'right' ? 'flex-row-reverse' : 'flex-row'}`}>
        <div className="w-6 h-6 rounded-full bg-white/[0.06] animate-pulse flex-shrink-0" />
        <div className="space-y-1.5">
          <div className="h-2.5 w-20 bg-white/[0.04] rounded animate-pulse" />
          <div className={`h-10 rounded-xl animate-pulse ${align === 'right' ? 'w-48 bg-[#1a1a0d]/50' : 'w-56 bg-white/[0.04]'}`} />
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════

export default function ChatPanel({ userId }: ChatPanelProps) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConvoId, setActiveConvoId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingConvos, setLoadingConvos] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);
  const [mobileShowThread, setMobileShowThread] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // ─── Fetch conversations ───
  const fetchConversations = useCallback(async () => {
    try {
      const res = await fetch(`/api/conversations?userId=${userId}`);
      if (res.ok) {
        const data = await res.json();
        setConversations(data);
      }
    } catch {
      // silent fail on poll
    }
  }, [userId]);

  useEffect(() => {
    setLoadingConvos(true);
    fetchConversations().finally(() => setLoadingConvos(false));
  }, [fetchConversations]);

  // ─── Fetch messages for active conversation ───
  const fetchMessages = useCallback(async (convoId: string) => {
    try {
      const res = await fetch(`/api/conversations/${convoId}/messages?userId=${userId}`);
      if (res.ok) {
        const data = await res.json();
        setMessages(data);
      }
    } catch {
      // silent fail on poll
    }
  }, [userId]);

  // When active conversation changes
  useEffect(() => {
    if (!activeConvoId) {
      setMessages([]);
      return;
    }

    setLoadingMessages(true);
    fetchMessages(activeConvoId).finally(() => setLoadingMessages(false));
  }, [activeConvoId, fetchMessages]);

  // ─── Polling ───
  useEffect(() => {
    if (pollRef.current) clearInterval(pollRef.current);

    pollRef.current = setInterval(() => {
      fetchConversations();
      if (activeConvoId) {
        fetchMessages(activeConvoId);
      }
    }, 3000);

    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [fetchConversations, fetchMessages, activeConvoId]);

  // ─── Auto-scroll to bottom ───
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // ─── Select conversation ───
  function selectConversation(id: string) {
    setActiveConvoId(id);
    setMobileShowThread(true);
    // Focus input after a tick
    setTimeout(() => inputRef.current?.focus(), 100);
  }

  // ─── Send message ───
  async function handleSend() {
    const content = inputValue.trim();
    if (!content || !activeConvoId || sending) return;

    setSending(true);
    setInputValue('');

    try {
      const res = await fetch(`/api/conversations/${activeConvoId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, content }),
      });

      if (res.ok) {
        const newMsg = await res.json();
        setMessages(prev => [...prev, newMsg]);
        // Update conversation list to reflect new last message
        fetchConversations();
      }
    } catch {
      // restore input on failure
      setInputValue(content);
    } finally {
      setSending(false);
      inputRef.current?.focus();
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  // ─── Filter conversations by search ───
  const filteredConversations = conversations.filter(c => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    const name = (c.title || c.otherParticipants[0]?.name || '').toLowerCase();
    const lastContent = (c.lastMessage?.content || '').toLowerCase();
    return name.includes(q) || lastContent.includes(q);
  });

  // ─── Active conversation data ───
  const activeConvo = conversations.find(c => c.id === activeConvoId);
  const activeOther = activeConvo?.otherParticipants[0];

  return (
    <div className="flex h-[calc(100vh-56px-48px)] max-h-[800px] min-h-[500px] rounded-xl border border-white/[0.10] overflow-hidden bg-[#0a0a0a]">

      {/* ═══════════════════════════════════════════ */}
      {/* LEFT: Conversation List                    */}
      {/* ═══════════════════════════════════════════ */}
      <div
        className={`w-full md:w-[280px] md:min-w-[280px] flex-shrink-0 border-r border-white/[0.10] flex flex-col ${
          mobileShowThread ? 'hidden md:flex' : 'flex'
        }`}
      >
        {/* Header */}
        <div className="px-3 pt-4 pb-3 space-y-3 border-b border-white/[0.10]">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-[14px] font-medium text-white tracking-[-0.01em]">Messages</h2>
            <button
              className="p-1.5 rounded-lg text-white/50 hover:text-white/80 hover:bg-white/[0.04] transition-colors"
              title="New Conversation"
            >
              <IconPlus />
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none">
              <IconSearch />
            </div>
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-[#141414] border border-white/[0.12] rounded-lg pl-9 pr-3 py-2 text-[12px] text-white/85 placeholder:text-white/40 outline-none focus:border-white/[0.15] transition-colors"
            />
          </div>
        </div>

        {/* Conversation list */}
        <div className="flex-1 overflow-y-auto">
          {loadingConvos ? (
            <div>
              <ConversationSkeleton />
              <ConversationSkeleton />
              <ConversationSkeleton />
              <ConversationSkeleton />
              <ConversationSkeleton />
            </div>
          ) : filteredConversations.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full px-6 text-center">
              <span className="text-white/25 mb-3">
                <IconChat />
              </span>
              <p className="text-[13px] text-white/45">
                {searchQuery ? 'No conversations match your search' : 'No conversations yet'}
              </p>
            </div>
          ) : (
            filteredConversations.map(c => (
              <ConversationItem
                key={c.id}
                conversation={c}
                active={c.id === activeConvoId}
                userId={userId}
                onClick={() => selectConversation(c.id)}
              />
            ))
          )}
        </div>
      </div>

      {/* ═══════════════════════════════════════════ */}
      {/* RIGHT: Message Thread                      */}
      {/* ═══════════════════════════════════════════ */}
      <div
        className={`flex-1 flex flex-col min-w-0 ${
          !mobileShowThread ? 'hidden md:flex' : 'flex'
        }`}
      >
        {!activeConvoId ? (
          /* ── Empty state ── */
          <div className="flex-1 flex flex-col items-center justify-center text-center px-8">
            <span className="text-white/[0.06] mb-4">
              <IconChat />
            </span>
            <p className="text-[14px] text-white/45 mb-1">Select a conversation</p>
            <p className="text-[12px] text-white/30">Choose from your existing conversations on the left</p>
          </div>
        ) : (
          <>
            {/* ── Thread Header ── */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.10] bg-[#0a0a0a] flex-shrink-0">
              {/* Mobile back button */}
              <button
                onClick={() => setMobileShowThread(false)}
                className="p-1 rounded-md text-white/50 hover:text-white/80 transition-colors md:hidden"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <Avatar
                name={activeConvo?.title || activeOther?.name || 'Unknown'}
                avatarUrl={activeOther?.avatarUrl || null}
                size={32}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-medium text-white truncate">
                    {activeConvo?.title || activeOther?.name || 'Conversation'}
                  </span>
                  {activeOther?.role && (
                    <span className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${roleBadgeStyle(activeOther.role)}`}>
                      {activeOther.role}
                    </span>
                  )}
                </div>
                {activeConvo?.type && activeConvo.type !== 'direct' && (
                  <span className="font-mono text-[10px] text-white/40 tracking-[0.06em]">
                    {activeConvo.type.replace(/_/g, ' ')}
                  </span>
                )}
              </div>
            </div>

            {/* ── Messages Area ── */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
              {loadingMessages ? (
                <div className="space-y-1">
                  <MessageSkeleton align="left" />
                  <MessageSkeleton align="right" />
                  <MessageSkeleton align="left" />
                  <MessageSkeleton align="right" />
                </div>
              ) : messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <p className="text-[13px] text-white/40 mb-1">No messages yet</p>
                  <p className="text-[11px] text-white/25">Send a message to start the conversation</p>
                </div>
              ) : (
                <>
                  {messages.map((msg, idx) => {
                    const isOwn = msg.sender.id === userId;
                    const prev = idx > 0 ? messages[idx - 1] : null;
                    const showHeader =
                      !prev ||
                      prev.sender.id !== msg.sender.id ||
                      prev.messageType === 'system' ||
                      msg.messageType === 'system' ||
                      new Date(msg.createdAt).getTime() - new Date(prev.createdAt).getTime() > 300000; // 5 min gap

                    return (
                      <MessageBubble
                        key={msg.id}
                        message={msg}
                        isOwn={isOwn}
                        showHeader={showHeader}
                      />
                    );
                  })}
                  <div ref={messagesEndRef} />
                </>
              )}
            </div>

            {/* ── Input Area ── */}
            <div className="flex-shrink-0 px-4 pb-4 pt-2">
              <div className="flex items-center gap-2 bg-[#141414] border border-white/[0.12] rounded-xl px-3 py-2 focus-within:border-white/[0.15] transition-colors">
                {/* Attachment placeholder */}
                <button
                  className="p-1 rounded-md text-white/40 hover:text-white/60 transition-colors flex-shrink-0"
                  title="Attach file (coming soon)"
                >
                  <IconAttach />
                </button>

                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Type a message..."
                  value={inputValue}
                  onChange={e => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent text-[13px] text-white/90 placeholder:text-white/40 outline-none min-w-0"
                />

                {/* Send button */}
                <button
                  onClick={handleSend}
                  disabled={!inputValue.trim() || sending}
                  className={`p-2 rounded-lg transition-all flex-shrink-0 ${
                    inputValue.trim() && !sending
                      ? 'bg-[#FFFFFF] text-black hover:bg-[#d4e211]'
                      : 'bg-white/[0.04] text-white/30 cursor-not-allowed'
                  }`}
                >
                  <IconSend />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
