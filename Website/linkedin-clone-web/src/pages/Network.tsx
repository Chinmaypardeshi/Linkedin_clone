import { useState } from 'react';
import { UserCheck, UserPlus, Users } from 'lucide-react';
import { INITIAL_CONNECTIONS } from '../data/mockData';
import type { ConnectionPerson } from '../types';

export default function Network() {
  const [people, setPeople] = useState<ConnectionPerson[]>(INITIAL_CONNECTIONS);

  const invitations = people.filter((p) => p.status === 'PENDING_RECEIVED');
  const suggestions = people.filter((p) => p.status === 'SUGGESTED');
  const connections = people.filter((p) => p.status === 'CONNECTED');

  const acceptInvite = (id: string) => {
    setPeople((prev) => prev.map((p) => (p.id === id ? { ...p, status: 'CONNECTED' } : p)));
  };

  const ignoreOrRemove = (id: string) => {
    setPeople((prev) => prev.filter((p) => p.id !== id));
  };

  const sendConnect = (id: string) => {
    setPeople((prev) => prev.map((p) => (p.id === id ? { ...p, status: 'CONNECTED' } : p)));
  };

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
      {/* Left Summary */}
      <aside className="md:col-span-4">
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">Manage my network</h2>
          <div className="mt-3 space-y-2 text-sm text-slate-600">
            <div className="flex items-center justify-between py-1">
              <span className="flex items-center gap-2">
                <Users size={16} /> Connections
              </span>
              <span className="font-semibold text-slate-900">{connections.length + 311}</span>
            </div>
            <div className="flex items-center justify-between py-1">
              <span className="flex items-center gap-2">
                <UserPlus size={16} /> Pending Invitations
              </span>
              <span className="font-semibold text-blue-700">{invitations.length}</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <section className="space-y-4 md:col-span-8">
        {/* Invitations */}
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">
            Invitations ({invitations.length})
          </h2>
          {invitations.length === 0 ? (
            <p className="mt-2 text-xs text-slate-500">No pending invitations.</p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-100">
              {invitations.map((person) => (
                <li key={person.id} className="flex items-center justify-between gap-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{person.name}</p>
                    <p className="text-xs text-slate-600">{person.headline}</p>
                    <p className="text-xs text-slate-400">
                      {person.mutualConnections} mutual connections
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => ignoreOrRemove(person.id)}
                      className="rounded-full px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100"
                    >
                      Ignore
                    </button>
                    <button
                      type="button"
                      onClick={() => acceptInvite(person.id)}
                      className="rounded-full border border-blue-700 px-4 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-50"
                    >
                      Accept
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* People You May Know */}
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">People you may know</h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {suggestions.map((person) => (
              <div
                key={person.id}
                className="flex flex-col justify-between rounded-lg border border-slate-200 p-4"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">{person.name}</p>
                  <p className="mt-0.5 text-xs text-slate-600">{person.headline}</p>
                  <p className="mt-2 text-xs text-slate-400">
                    {person.mutualConnections} mutual connections
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => sendConnect(person.id)}
                  className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-full border border-blue-700 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50"
                >
                  <UserPlus size={14} /> Connect
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Active Connections */}
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">Recent Connections</h2>
          <ul className="mt-3 divide-y divide-slate-100">
            {connections.map((person) => (
              <li key={person.id} className="flex items-center justify-between py-2.5">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{person.name}</p>
                  <p className="text-xs text-slate-600">{person.headline}</p>
                </div>
                <span className="flex items-center gap-1 text-xs font-medium text-emerald-700">
                  <UserCheck size={14} /> Connected
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
