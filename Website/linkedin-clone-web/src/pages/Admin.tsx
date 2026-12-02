import { useState } from 'react';
import { AlertTriangle, Briefcase, Building2, FileText, Users } from 'lucide-react';

interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  role: 'USER' | 'RECRUITER';
  status: 'Active' | 'Suspended';
}

interface ReportRow {
  id: string;
  targetType: 'Post' | 'User';
  targetTitle: string;
  reason: string;
  reportedBy: string;
}

const INITIAL_USERS: AdminUserRow[] = [
  { id: 'u1', name: 'Chinmay Pardeshi', email: 'chinmay@example.com', role: 'USER', status: 'Active' },
  { id: 'u2', name: 'Meera Nair', email: 'meera@recruit.io', role: 'RECRUITER', status: 'Active' },
  { id: 'u3', name: 'Spam Bot Account', email: 'promo99@spam.net', role: 'USER', status: 'Suspended' },
];

const INITIAL_REPORTS: ReportRow[] = [
  {
    id: 'r1',
    targetType: 'Post',
    targetTitle: '"Guaranteed crypto returns in 24 hours..."',
    reason: 'Spam / Scam link',
    reportedBy: 'Rohan Deshmukh',
  },
  {
    id: 'r2',
    targetType: 'User',
    targetTitle: 'Fake Recruiter Profile #402',
    reason: 'Impersonation',
    reportedBy: 'Ananya Kulkarni',
  },
];

export default function Admin() {
  const [users, setUsers] = useState<AdminUserRow[]>(INITIAL_USERS);
  const [reports, setReports] = useState<ReportRow[]>(INITIAL_REPORTS);

  const toggleUserStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u
      )
    );
  };

  const resolveReport = (id: string) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Admin Dashboard</h1>
        <p className="text-xs text-slate-500">Platform analytics, user accounts, and content moderation</p>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Total Users</span>
            <Users size={16} className="text-blue-700" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">12,480</p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Companies</span>
            <Building2 size={16} className="text-indigo-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">640</p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Active Jobs</span>
            <Briefcase size={16} className="text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">1,920</p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Total Posts</span>
            <FileText size={16} className="text-amber-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">48,310</p>
        </div>
      </div>

      {/* User Management Table */}
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-900">User & Recruiter Accounts</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-slate-500">
              <tr>
                <th className="py-2">Name</th>
                <th className="py-2">Email</th>
                <th className="py-2">Role</th>
                <th className="py-2">Status</th>
                <th className="py-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="py-2.5 font-medium text-slate-900">{u.name}</td>
                  <td className="py-2.5 text-slate-600">{u.email}</td>
                  <td className="py-2.5">
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                      {u.role}
                    </span>
                  </td>
                  <td className="py-2.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-medium ${
                        u.status === 'Active'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => toggleUserStatus(u.id)}
                      className="rounded border border-slate-300 px-3 py-1 font-medium text-slate-700 hover:bg-slate-50"
                    >
                      {u.status === 'Active' ? 'Suspend' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Reported Content Moderation */}
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <AlertTriangle size={16} className="text-amber-600" />
          <h2 className="text-sm font-semibold text-slate-900">
            Reported Content ({reports.length})
          </h2>
        </div>

        {reports.length === 0 ? (
          <p className="mt-3 text-xs text-slate-500">All reports resolved.</p>
        ) : (
          <div className="mt-3 divide-y divide-slate-100">
            {reports.map((rep) => (
              <div key={rep.id} className="flex flex-wrap items-center justify-between gap-4 py-3">
                <div>
                  <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                    {rep.targetType}
                  </span>
                  <p className="mt-1 text-sm font-medium text-slate-900">{rep.targetTitle}</p>
                  <p className="text-xs text-slate-500">
                    Reason: {rep.reason} · Reported by {rep.reportedBy}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => resolveReport(rep.id)}
                    className="rounded-full border border-slate-300 px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
                  >
                    Dismiss
                  </button>
                  <button
                    type="button"
                    onClick={() => resolveReport(rep.id)}
                    className="rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700"
                  >
                    Remove & Block
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
