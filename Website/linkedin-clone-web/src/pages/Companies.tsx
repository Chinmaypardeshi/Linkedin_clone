import { useState, type FormEvent } from 'react';
import { Building2, Check, Globe, MapPin, Plus, Users, X } from 'lucide-react';
import { INITIAL_COMPANIES } from '../data/mockData';
import type { Company } from '../types';

export default function Companies() {
  const [companies, setCompanies] = useState<Company[]>(INITIAL_COMPANIES);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_COMPANIES[0].id);
  const [followedIds, setFollowedIds] = useState<Record<string, boolean>>({});
  const [modalOpen, setModalOpen] = useState(false);

  // New Company Form State
  const [name, setName] = useState('');
  const [tagline, setTagline] = useState('');
  const [industry, setIndustry] = useState('Software & Cloud');
  const [companySize, setCompanySize] = useState('11-50 employees');
  const [location, setLocation] = useState('');
  const [website, setWebsite] = useState('');
  const [about, setAbout] = useState('');

  const activeCompany = companies.find((c) => c.id === selectedId) || companies[0];

  const toggleFollow = (companyId: string) => {
    const isFollowing = Boolean(followedIds[companyId]);
    setFollowedIds((prev) => ({ ...prev, [companyId]: !isFollowing }));
    setCompanies((prev) =>
      prev.map((c) =>
        c.id === companyId
          ? { ...c, followersCount: c.followersCount + (isFollowing ? -1 : 1) }
          : c
      )
    );
  };

  const handleCreateCompany = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const created: Company = {
      id: `co_${Date.now()}`,
      name: name.trim(),
      tagline: tagline.trim() || 'Building innovative products',
      industry,
      companySize,
      location: location.trim() || 'Pune, Maharashtra',
      website: website.trim() || 'https://example.com',
      about: about.trim() || 'Company profile overview.',
      followersCount: 1,
      openJobsCount: 0,
      updates: [
        {
          id: `up_${Date.now()}`,
          text: `Welcome to the official ${name.trim()} page!`,
          date: 'Just now',
        },
      ],
    };

    setCompanies((prev) => [created, ...prev]);
    setSelectedId(created.id);
    setFollowedIds((prev) => ({ ...prev, [created.id]: true }));
    setModalOpen(false);
    setName('');
    setTagline('');
    setLocation('');
    setWebsite('');
    setAbout('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div>
          <h1 className="text-lg font-bold text-slate-900">Company Pages</h1>
          <p className="text-xs text-slate-500">
            Follow organizations, read updates, and explore open roles
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-1.5 rounded-full bg-blue-700 px-4 py-1.5 text-sm font-semibold text-white hover:bg-blue-800"
        >
          <Plus size={16} /> Create Company Page
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {/* Company List */}
        <div className="space-y-3 md:col-span-5">
          {companies.map((company) => {
            const isSelected = activeCompany?.id === company.id;
            const isFollowing = Boolean(followedIds[company.id]);
            return (
              <div
                key={company.id}
                onClick={() => setSelectedId(company.id)}
                className={`cursor-pointer rounded-lg border p-4 transition ${
                  isSelected
                    ? 'border-blue-700 bg-blue-50/40 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                      <Building2 size={20} />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-slate-900">{company.name}</h2>
                      <p className="text-xs text-slate-600">{company.tagline}</p>
                      <p className="mt-1 text-[11px] text-slate-400">
                        {company.industry} · {company.followersCount.toLocaleString()} followers
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFollow(company.id);
                    }}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                      isFollowing
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                        : 'border-blue-700 text-blue-700 hover:bg-blue-50'
                    }`}
                  >
                    {isFollowing ? (
                      <span className="flex items-center gap-1">
                        <Check size={13} /> Following
                      </span>
                    ) : (
                      '+ Follow'
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Company Detail */}
        <div className="md:col-span-7">
          {activeCompany && (
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
              <div className="h-24 bg-gradient-to-r from-slate-800 to-blue-800" />
              <div className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">{activeCompany.name}</h2>
                    <p className="text-sm text-slate-600">{activeCompany.tagline}</p>
                    <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <MapPin size={13} /> {activeCompany.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users size={13} /> {activeCompany.companySize}
                      </span>
                      <span className="flex items-center gap-1">
                        <Globe size={13} /> {activeCompany.website}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleFollow(activeCompany.id)}
                    className="rounded-full bg-blue-700 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
                  >
                    {followedIds[activeCompany.id] ? 'Following' : 'Follow Company'}
                  </button>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <h3 className="text-sm font-semibold text-slate-900">Overview</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {activeCompany.about}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <h3 className="text-sm font-semibold text-slate-900">Recent Updates</h3>
                  <ul className="mt-2 space-y-2">
                    {activeCompany.updates.map((u) => (
                      <li
                        key={u.id}
                        className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs text-slate-700"
                      >
                        <p>{u.text}</p>
                        <span className="mt-1 block text-[11px] text-slate-400">{u.date}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Create Company Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-semibold text-slate-900">Create a Company Page</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateCompany} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-700">Company Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Nealamrut Tech"
                  className="mt-1 w-full rounded border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">Tagline</label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="Short description of what you do"
                  className="mt-1 w-full rounded border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700">Industry</label>
                  <input
                    type="text"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="mt-1 w-full rounded border border-slate-300 px-3 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">Company Size</label>
                  <select
                    value={companySize}
                    onChange={(e) => setCompanySize(e.target.value)}
                    className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-sm"
                  >
                    <option value="2-10 employees">2-10 employees</option>
                    <option value="11-50 employees">11-50 employees</option>
                    <option value="51-200 employees">51-200 employees</option>
                    <option value="201-500 employees">201-500 employees</option>
                    <option value="500+ employees">500+ employees</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700">Location</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Pune, Maharashtra"
                    className="mt-1 w-full rounded border border-slate-300 px-3 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">Website</label>
                  <input
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://example.com"
                    className="mt-1 w-full rounded border border-slate-300 px-3 py-1.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">About</label>
                <textarea
                  rows={3}
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                  className="mt-1 w-full rounded border border-slate-300 p-2 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full px-4 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-blue-700 px-5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
                >
                  Create Page
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
