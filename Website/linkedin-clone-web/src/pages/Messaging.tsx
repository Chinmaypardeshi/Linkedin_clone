import { useEffect, useState, type FormEvent } from 'react';
import { CheckCheck, Paperclip, Send } from 'lucide-react';
import api from '../api/axios';

interface ChatMessage {
  id: string;
  sender: 'me' | 'them';
  text: string;
  time: string;
}

interface Conversation {
  id: string;
  name: string;
  headline: string;
  online: boolean;
  messages: ChatMessage[];
}

interface ApiPartnerRow {
  id: number | string;
  name: string;
  email: string;
  role?: string;
}

interface ApiMessageRow {
  id: number | string;
  sender_id: number | string;
  recipient_id: number | string;
  body: string;
  created_at?: string;
}

const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv1',
    name: 'Priyanka Das',
    headline: 'Senior Backend Engineer at Zorvyn FinTech',
    online: true,
    messages: [
      {
        id: 'm1',
        sender: 'them',
        text: 'Hi Chinmay, thanks for pushing the ledger API updates!',
        time: '10:15 AM',
      },
      {
        id: 'm2',
        sender: 'me',
        text: 'Happy to help! Let me know once QA finishes testing the batch import.',
        time: '10:18 AM',
      },
    ],
  },
  {
    id: 'conv2',
    name: 'Meera Nair',
    headline: 'Technical Recruiter · Hiring Full Stack & Java Devs',
    online: false,
    messages: [
      {
        id: 'm3',
        sender: 'them',
        text: 'Hello! Are you open to Full Stack Engineer roles in Pune?',
        time: 'Yesterday',
      },
    ],
  },
];

function formatTime(iso?: string): string {
  if (!iso) {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  const date = new Date(iso);
  return Number.isNaN(date.getTime())
    ? 'Just now'
    : date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function Messaging() {
  const [conversations, setConversations] = useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [activeId, setActiveId] = useState<string>(INITIAL_CONVERSATIONS[0].id);
  const [draft, setDraft] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [isLiveApi, setIsLiveApi] = useState(false);

  const currentUserId = (() => {
    try {
      const raw = JSON.parse(localStorage.getItem('user') || 'null') as {
        id?: number | string;
      } | null;
      return raw?.id !== undefined ? String(raw.id) : '';
    } catch {
      return '';
    }
  })();

  useEffect(() => {
    let active = true;
    api
      .get<ApiPartnerRow[]>('/messages/partners')
      .then((res) => {
        if (!active || !Array.isArray(res.data) || res.data.length === 0) return;
        const mapped: Conversation[] = res.data.map((u, idx) => ({
          id: String(u.id),
          name: u.name,
          headline:
            u.role === 'RECRUITER'
              ? `Recruiter · ${u.email}`
              : `Member · ${u.email}`,
          online: idx === 0,
          messages: [],
        }));
        setConversations(mapped);
        setActiveId(mapped[0].id);
        setIsLiveApi(true);
      })
      .catch(() => {
        if (active) {
          setIsLiveApi(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!isLiveApi || !activeId || !/^\d+$/.test(activeId)) return;

    let active = true;
    api
      .get<ApiMessageRow[]>(`/messages/${activeId}`)
      .then((res) => {
        if (!active || !Array.isArray(res.data)) return;
        const mappedMsgs: ChatMessage[] = res.data.map((m) => ({
          id: String(m.id),
          sender: currentUserId && String(m.sender_id) === currentUserId ? 'me' : 'them',
          text: m.body,
          time: formatTime(m.created_at),
        }));
        setConversations((prev) =>
          prev.map((c) => (c.id === activeId ? { ...c, messages: mappedMsgs } : c))
        );
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [activeId, isLiveApi, currentUserId]);

  const activeConv = conversations.find((c) => c.id === activeId) || conversations[0];

  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !activeConv) return;
    setStatusMsg('');

    const fallbackMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      sender: 'me',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    if (isLiveApi && /^\d+$/.test(activeConv.id)) {
      try {
        const res = await api.post<ApiMessageRow>(`/messages/${activeConv.id}`, {
          body: text,
        });
        const savedMsg: ChatMessage = {
          id: String(res.data.id),
          sender: 'me',
          text: res.data.body,
          time: formatTime(res.data.created_at),
        };
        setConversations((prev) =>
          prev.map((c) =>
            c.id === activeConv.id ? { ...c, messages: [...c.messages, savedMsg] } : c
          )
        );
        setDraft('');
        return;
      } catch {
        setStatusMsg('Sign in first (/login) to save messages to PostgreSQL.');
        return;
      }
    }

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConv.id ? { ...c, messages: [...c.messages, fallbackMsg] } : c
      )
    );
    setDraft('');
  };

  return (
    <div className="space-y-2">
      {statusMsg && (
        <div className="rounded-md border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-medium text-amber-800">
          {statusMsg}
        </div>
      )}

      <div className="grid h-[calc(100vh-7.5rem)] grid-cols-1 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm md:grid-cols-12">
        {/* Left Conversation List */}
        <aside className="border-r border-slate-200 md:col-span-4">
          <div className="border-b border-slate-200 px-4 py-3">
            <h2 className="text-base font-semibold text-slate-900">Messaging</h2>
          </div>
          <div className="divide-y divide-slate-100 overflow-y-auto">
            {conversations.map((conv) => {
              const lastMsg = conv.messages[conv.messages.length - 1];
              const isActive = conv.id === activeConv?.id;
              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => setActiveId(conv.id)}
                  className={`flex w-full items-start gap-3 px-4 py-3 text-left transition ${
                    isActive ? 'bg-blue-50/60' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-700">
                    {conv.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                    {conv.online && (
                      <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="truncate text-sm font-semibold text-slate-900">{conv.name}</p>
                      <span className="text-[11px] text-slate-400">{lastMsg?.time}</span>
                    </div>
                    <p className="truncate text-xs text-slate-500">
                      {lastMsg?.text || 'No messages yet'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Active Thread */}
        <section className="flex flex-col md:col-span-8">
          {activeConv ? (
            <>
              <div className="border-b border-slate-200 px-5 py-3">
                <h3 className="text-sm font-semibold text-slate-900">{activeConv.name}</h3>
                <p className="text-xs text-slate-500">
                  {activeConv.online ? 'Online' : 'Offline'} · {activeConv.headline}
                </p>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50/60 p-5">
                {activeConv.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === 'me' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-md rounded-2xl px-4 py-2 text-sm ${
                        msg.sender === 'me'
                          ? 'bg-blue-700 text-white'
                          : 'border border-slate-200 bg-white text-slate-800'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="mt-1 flex items-center gap-1 text-[11px] text-slate-400">
                      {msg.time}
                      {msg.sender === 'me' && <CheckCheck size={12} className="text-blue-600" />}
                    </span>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleSendMessage}
                className="flex items-center gap-2 border-t border-slate-200 bg-white px-4 py-3"
              >
                <button
                  type="button"
                  className="rounded-full p-2 text-slate-500 hover:bg-slate-100"
                  title="Attach file"
                >
                  <Paperclip size={18} />
                </button>
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Write a message..."
                  className="flex-1 rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-sm outline-none focus:border-blue-600 focus:bg-white"
                />
                <button
                  type="submit"
                  disabled={!draft.trim()}
                  className="flex items-center gap-1 rounded-full bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 disabled:opacity-50"
                >
                  <Send size={15} />
                </button>
              </form>
            </>
          ) : null}
        </section>
      </div>
    </div>
  );
}