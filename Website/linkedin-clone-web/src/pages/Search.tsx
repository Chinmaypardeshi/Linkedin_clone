import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Briefcase, Building2, FileText, MapPin, Users } from 'lucide-react';
import {
  INITIAL_COMPANIES,
  INITIAL_CONNECTIONS,
  INITIAL_JOBS,
  INITIAL_POSTS,
} from '../data/mockData';

type SearchTab = 'ALL' | 'PEOPLE' | 'JOBS' | 'COMPANIES' | 'POSTS';

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = (searchParams.get('q') || '').trim();
  const [activeTab, setActiveTab] = useState<SearchTab>('ALL');
  const [locationFilter, setLocationFilter] = useState('');

  const q = query.toLowerCase();
  const loc = locationFilter.toLowerCase().trim();

  const peopleResults = INITIAL_CONNECTIONS.filter(
    (p) =>
      (!q || p.name.toLowerCase().includes(q) || p.headline.toLowerCase().includes(q)) &&
      (!loc || p.headline.toLowerCase().includes(loc))
  );

  const jobResults = INITIAL_JOBS.filter(
    (j) =>
      (!q ||
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.skills.some((s) => s.toLowerCase().includes(q))) &&
      (!loc || j.location.toLowerCase().includes(loc))
  );

  const companyResults = INITIAL_COMPANIES.filter(
    (c) =>
      (!q ||
        c.name.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.industry.toLowerCase().includes(q)) &&
      (!loc || c.location.toLowerCase().includes(loc))
  );

  const postResults = INITIAL_POSTS.filter(
    (post) =>
      !q ||
      post.content.toLowerCase().includes(q) ||
      post.authorName.toLowerCase().includes(q)
  );

  const tabs: { key: SearchTab; label: string; count: number }[] = [
    {
      key: 'ALL',
      label: 'All',
      count: peopleResults.length + jobResults.length + companyResults.length + postResults.length,
    },
    { key: 'PEOPLE', label: 'People', count: peopleResults.length },
    { key: 'JOBS', label: 'Jobs', count: jobResults.length },
    { key: 'COMPANIES', label: 'Companies', count: companyResults.length },
    { key: 'POSTS', label: 'Posts', count: postResults.length },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                activeTab === tab.key
                  ? 'bg-blue-700 text-white'
                  : 'border border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <MapPin size={14} className="absolute top-2.5 left-2.5 text-slate-400" />
            <input
              type="text"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              placeholder="Filter by location..."
              className="rounded-full border border-slate-300 py-1 pr-3 pl-7 text-xs outline-none focus:border-blue-600"
            />
          </div>
          {(query || locationFilter) && (
            <button
              type="button"
              onClick={() => {
                setSearchParams({});
                setLocationFilter('');
              }}
              className="text-xs font-medium text-blue-700 hover:underline"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {query && (
        <p className="text-xs text-slate-500">
          Showing results for <span className="font-semibold text-slate-800">"{query}"</span>
        </p>
      )}

      {(activeTab === 'ALL' || activeTab === 'PEOPLE') && peopleResults.length > 0 && (
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Users size={16} className="text-blue-700" /> People
          </h2>
          <ul className="mt-3 divide-y divide-slate-100">
            {peopleResults.map((person) => (
              <li key={person.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{person.name}</p>
                  <p className="text-xs text-slate-600">{person.headline}</p>
                </div>
                <Link
                  to="/network"
                  className="rounded-full border border-blue-700 px-3.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-50"
                >
                  View
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(activeTab === 'ALL' || activeTab === 'JOBS') && jobResults.length > 0 && (
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Briefcase size={16} className="text-emerald-600" /> Jobs
          </h2>
          <ul className="mt-3 divide-y divide-slate-100">
            {jobResults.map((job) => (
              <li key={job.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-semibold text-blue-700">{job.title}</p>
                  <p className="text-xs text-slate-700">
                    {job.company} · {job.location}
                  </p>
                </div>
                <Link
                  to="/jobs"
                  className="rounded-full border border-slate-300 px-3.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Open Job
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(activeTab === 'ALL' || activeTab === 'COMPANIES') && companyResults.length > 0 && (
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Building2 size={16} className="text-indigo-600" /> Companies
          </h2>
          <ul className="mt-3 divide-y divide-slate-100">
            {companyResults.map((company) => (
              <li key={company.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{company.name}</p>
                  <p className="text-xs text-slate-600">
                    {company.industry} · {company.location}
                  </p>
                </div>
                <Link
                  to="/companies"
                  className="rounded-full border border-slate-300 px-3.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  View Page
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(activeTab === 'ALL' || activeTab === 'POSTS') && postResults.length > 0 && (
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <FileText size={16} className="text-amber-600" /> Posts
          </h2>
          <ul className="mt-3 divide-y divide-slate-100">
            {postResults.map((post) => (
              <li key={post.id} className="py-3">
                <p className="text-xs font-semibold text-slate-900">{post.authorName}</p>
                <p className="mt-1 text-sm text-slate-700">{post.content}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
