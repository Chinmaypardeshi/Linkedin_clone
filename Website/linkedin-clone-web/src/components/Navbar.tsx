import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Bell, Briefcase, Building2, Home, MessageSquare, ShieldCheck, Users } from 'lucide-react';

const INITIAL_NOTIFICATIONS = [
  { id: 'n1', text: 'Priyanka Das sent you a connection request.', unread: true },
  { id: 'n2', text: 'Rohan Deshmukh liked your post.', unread: true },
  { id: 'n3', text: 'Your application for Software Engineer at Zorvyn FinTech was viewed.', unread: false },
];

export default function Navbar() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [searchText, setSearchText] = useState(searchParams.get('q') || '');
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(searchText.trim())}`);
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white px-4 py-2">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link to="/feed" className="text-lg font-bold text-blue-700">
            InClone
          </Link>
          <form onSubmit={handleSearchSubmit}>
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search people, jobs, companies..."
              className="hidden w-64 rounded border border-slate-300 bg-slate-100 px-3 py-1.5 text-sm outline-none focus:border-blue-600 focus:bg-white sm:block"
            />
          </form>
        </div>

        <nav className="flex items-center gap-5 text-xs text-slate-600 sm:gap-6">
          <Link to="/feed" className="flex flex-col items-center hover:text-black">
            <Home size={18} />
            <span>Home</span>
          </Link>
          <Link to="/network" className="flex flex-col items-center hover:text-black">
            <Users size={18} />
            <span>Network</span>
          </Link>
          <Link to="/jobs" className="flex flex-col items-center hover:text-black">
            <Briefcase size={18} />
            <span>Jobs</span>
          </Link>
          <Link to="/companies" className="flex flex-col items-center hover:text-black">
            <Building2 size={18} />
            <span>Companies</span>
          </Link>
          <Link to="/messaging" className="flex flex-col items-center hover:text-black">
            <MessageSquare size={18} />
            <span>Messaging</span>
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              className="relative flex flex-col items-center hover:text-black"
            >
              <Bell size={18} />
              <span>Notifications</span>
              {unreadCount > 0 && (
                <span className="absolute -top-1 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-lg border border-slate-200 bg-white p-3 shadow-lg">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-xs font-semibold text-slate-900">Notifications</span>
                  <button
                    type="button"
                    onClick={markAllRead}
                    className="text-[11px] font-medium text-blue-700 hover:underline"
                  >
                    Mark all as read
                  </button>
                </div>
                <ul className="mt-2 space-y-2">
                  {notifications.map((n) => (
                    <li
                      key={n.id}
                      className={`rounded p-2 text-xs ${
                        n.unread ? 'bg-blue-50/70 font-medium text-slate-900' : 'text-slate-600'
                      }`}
                    >
                      {n.text}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <Link to="/profile/me" className="font-semibold text-slate-800 hover:text-black">
            Me
          </Link>
          <Link
            to="/admin"
            className="flex flex-col items-center text-slate-500 hover:text-blue-700"
            title="Admin Dashboard"
          >
            <ShieldCheck size={18} />
            <span>Admin</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
