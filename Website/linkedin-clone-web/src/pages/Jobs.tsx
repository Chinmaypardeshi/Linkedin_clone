import { useState, type FormEvent } from 'react';
import { Bookmark, Briefcase, CheckCircle2, MapPin, Plus, Search, Upload, X } from 'lucide-react';
import { INITIAL_JOBS } from '../data/mockData';
import type { Job } from '../types';

export default function Jobs() {
  const [jobs, setJobs] = useState<Job[]>(INITIAL_JOBS);
  const [selectedJobId, setSelectedJobId] = useState<string>(INITIAL_JOBS[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [appliedIds, setAppliedIds] = useState<Record<string, boolean>>({});

  // Apply Modal State
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [resumeName, setResumeName] = useState('Chinmay_Pardeshi_Resume.pdf');
  const [coverNote, setCoverNote] = useState('');

  // Recruiter Post Job Modal State
  const [postModalOpen, setPostModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newType, setNewType] = useState<Job['type']>('Full-time');
  const [newSalary, setNewSalary] = useState('');
  const [newSkills, setNewSkills] = useState('');
  const [newDescription, setNewDescription] = useState('');

  const filteredJobs = jobs.filter((job) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      job.title.toLowerCase().includes(q) ||
      job.company.toLowerCase().includes(q) ||
      job.location.toLowerCase().includes(q);
    const matchesType = typeFilter === 'ALL' || job.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const activeJob = filteredJobs.find((j) => j.id === selectedJobId) || filteredJobs[0];

  const toggleSave = (jobId: string) => {
    setSavedIds((prev) => ({ ...prev, [jobId]: !prev[jobId] }));
  };

  const handleApplySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!activeJob) return;
    setAppliedIds((prev) => ({ ...prev, [activeJob.id]: true }));
    setApplyModalOpen(false);
    setCoverNote('');
  };

  const handleCreateJob = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newCompany.trim()) return;

    const created: Job = {
      id: `j_${Date.now()}`,
      title: newTitle.trim(),
      company: newCompany.trim(),
      location: newLocation.trim() || 'Pune, India',
      type: newType,
      salary: newSalary.trim() || 'Competitive',
      postedAt: 'Just now',
      skills: newSkills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      description: newDescription.trim() || 'Role details provided during interview.',
    };

    setJobs((prev) => [created, ...prev]);
    setSelectedJobId(created.id);
    setPostModalOpen(false);
    setNewTitle('');
    setNewCompany('');
    setNewLocation('');
    setNewSalary('');
    setNewSkills('');
    setNewDescription('');
  };

  return (
    <div className="space-y-4">
      {/* Top Filter & Post Job Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="relative min-w-[240px] flex-1">
            <Search size={16} className="absolute top-2.5 left-3 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search job title, company, or location..."
              className="w-full rounded-md border border-slate-300 py-1.5 pr-3 pl-9 text-sm outline-none focus:border-blue-600"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm outline-none focus:border-blue-600"
          >
            <option value="ALL">All Job Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Remote">Remote</option>
            <option value="Internship">Internship</option>
            <option value="Contract">Contract</option>
          </select>
        </div>

        <button
          type="button"
          onClick={() => setPostModalOpen(true)}
          className="flex items-center gap-1.5 rounded-full bg-blue-700 px-4 py-1.5 text-sm font-semibold text-white hover:bg-blue-800"
        >
          <Plus size={16} /> Post a Job
        </button>
      </div>

      {/* Split Pane: Job List (Left) + Job Details (Right) */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <div className="space-y-2 md:col-span-5">
          {filteredJobs.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
              No matching jobs found.
            </div>
          ) : (
            filteredJobs.map((job) => {
              const isSelected = activeJob?.id === job.id;
              return (
                <button
                  key={job.id}
                  type="button"
                  onClick={() => setSelectedJobId(job.id)}
                  className={`w-full rounded-lg border p-4 text-left transition ${
                    isSelected
                      ? 'border-blue-700 bg-blue-50/40 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-blue-700">{job.title}</h3>
                    {appliedIds[job.id] && (
                      <span className="rounded bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                        Applied
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-slate-800">{job.company}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{job.location}</p>
                  <p className="mt-2 text-xs text-slate-400">
                    {job.type} · {job.postedAt}
                  </p>
                </button>
              );
            })
          )}
        </div>

        <div className="md:col-span-7">
          {activeJob ? (
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{activeJob.title}</h2>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {activeJob.company} · <span className="text-slate-500">{activeJob.location}</span>
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-600">
                    <span className="flex items-center gap-1">
                      <Briefcase size={14} /> {activeJob.type}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} /> {activeJob.salary}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3">
                {appliedIds[activeJob.id] ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white">
                    <CheckCircle2 size={16} /> Application Submitted
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setApplyModalOpen(true)}
                    className="rounded-full bg-blue-700 px-6 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                  >
                    Easy Apply
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => toggleSave(activeJob.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold ${
                    savedIds[activeJob.id]
                      ? 'border-blue-700 bg-blue-50 text-blue-700'
                      : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Bookmark size={15} fill={savedIds[activeJob.id] ? 'currentColor' : 'none'} />
                  <span>{savedIds[activeJob.id] ? 'Saved' : 'Save'}</span>
                </button>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <h3 className="text-sm font-semibold text-slate-900">Required Skills</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeJob.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <h3 className="mt-5 text-sm font-semibold text-slate-900">About the Job</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {activeJob.description}
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Easy Apply Modal */}
      {applyModalOpen && activeJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-semibold text-slate-900">
                Apply to {activeJob.company}
              </h3>
              <button
                type="button"
                onClick={() => setApplyModalOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleApplySubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700">Resume (PDF/DOCX)</label>
                <label className="mt-1 flex cursor-pointer items-center justify-between rounded-md border border-dashed border-slate-300 bg-slate-50 px-3 py-2.5 text-xs text-slate-700 hover:border-blue-600">
                  <span className="truncate font-medium">{resumeName}</span>
                  <span className="flex items-center gap-1 text-blue-700">
                    <Upload size={14} /> Change
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) setResumeName(file.name);
                    }}
                  />
                </label>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Short Note to Recruiter (Optional)
                </label>
                <textarea
                  rows={3}
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  placeholder="Highlight relevant experience..."
                  className="mt-1 w-full rounded-md border border-slate-300 p-2 text-sm outline-none focus:border-blue-600"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setApplyModalOpen(false)}
                  className="rounded-full px-4 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-blue-700 px-5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Recruiter Post Job Modal */}
      {postModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-semibold text-slate-900">Post a New Job Opening</h3>
              <button
                type="button"
                onClick={() => setPostModalOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateJob} className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700">Job Title</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Backend Engineer"
                    className="mt-1 w-full rounded border border-slate-300 px-3 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">Company</label>
                  <input
                    type="text"
                    required
                    value={newCompany}
                    onChange={(e) => setNewCompany(e.target.value)}
                    placeholder="Acme Corp"
                    className="mt-1 w-full rounded border border-slate-300 px-3 py-1.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700">Location</label>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="Pune, India"
                    className="mt-1 w-full rounded border border-slate-300 px-3 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">Job Type</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as Job['type'])}
                    className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-sm"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Remote">Remote</option>
                    <option value="Internship">Internship</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">Salary Range</label>
                  <input
                    type="text"
                    value={newSalary}
                    onChange={(e) => setNewSalary(e.target.value)}
                    placeholder="₹8L - ₹12L"
                    className="mt-1 w-full rounded border border-slate-300 px-3 py-1.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Required Skills (comma-separated)
                </label>
                <input
                  type="text"
                  value={newSkills}
                  onChange={(e) => setNewSkills(e.target.value)}
                  placeholder="Node.js, PostgreSQL, React"
                  className="mt-1 w-full rounded border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">Description</label>
                <textarea
                  rows={3}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Key responsibilities and requirements..."
                  className="mt-1 w-full rounded border border-slate-300 p-2 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPostModalOpen(false)}
                  className="rounded-full px-4 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-blue-700 px-5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
                >
                  Publish Job
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
