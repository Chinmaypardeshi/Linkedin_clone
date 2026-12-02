import { useState, type FormEvent } from 'react';
import { Briefcase, GraduationCap, MapPin, Pencil, Plus, X } from 'lucide-react';
import { CURRENT_USER } from '../data/mockData';
import type { User } from '../types';

export default function Profile() {
  const [user, setUser] = useState<User>(CURRENT_USER);
  const [isEditing, setIsEditing] = useState(false);
  const [headlineDraft, setHeadlineDraft] = useState(user.headline);
  const [locationDraft, setLocationDraft] = useState(user.location);
  const [aboutDraft, setAboutDraft] = useState(user.about);
  const [newSkill, setNewSkill] = useState('');

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    setUser((prev) => ({
      ...prev,
      headline: headlineDraft,
      location: locationDraft,
      about: aboutDraft,
    }));
    setIsEditing(false);
  };

  const handleAddSkill = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newSkill.trim();
    if (!trimmed || user.skills.includes(trimmed)) return;
    setUser((prev) => ({ ...prev, skills: [...prev.skills, trimmed] }));
    setNewSkill('');
  };

  const removeSkill = (skill: string) => {
    setUser((prev) => ({ ...prev, skills: prev.skills.filter((s) => s !== skill) }));
  };

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      {/* Header Card */}
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="h-36 bg-gradient-to-r from-blue-800 to-blue-600" />
        <div className="px-6 pb-6">
          <div className="flex items-end justify-between">
            <div className="-mt-14 flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-blue-100 text-3xl font-bold text-blue-700 shadow-sm">
              {user.avatarInitials}
            </div>
            <button
              type="button"
              onClick={() => setIsEditing((prev) => !prev)}
              className="flex items-center gap-1.5 rounded-full border border-slate-300 px-4 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <Pencil size={15} />
              <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
            </button>
          </div>

          {!isEditing ? (
            <div className="mt-3">
              <h1 className="text-2xl font-bold text-slate-900">{user.name}</h1>
              <p className="mt-1 text-sm text-slate-700">{user.headline}</p>
              <p className="mt-1.5 flex items-center gap-1 text-xs text-slate-500">
                <MapPin size={14} /> {user.location} ·{' '}
                <span className="font-semibold text-blue-700">
                  {user.connectionsCount} connections
                </span>
              </p>
            </div>
          ) : (
            <form onSubmit={handleSaveProfile} className="mt-4 space-y-3 rounded-lg bg-slate-50 p-4">
              <div>
                <label className="block text-xs font-medium text-slate-700">Headline</label>
                <input
                  type="text"
                  value={headlineDraft}
                  onChange={(e) => setHeadlineDraft(e.target.value)}
                  className="mt-1 w-full rounded border border-slate-300 bg-white px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">Location</label>
                <input
                  type="text"
                  value={locationDraft}
                  onChange={(e) => setLocationDraft(e.target.value)}
                  className="mt-1 w-full rounded border border-slate-300 bg-white px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">About</label>
                <textarea
                  rows={3}
                  value={aboutDraft}
                  onChange={(e) => setAboutDraft(e.target.value)}
                  className="mt-1 w-full rounded border border-slate-300 bg-white p-2 text-sm"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-blue-700 px-5 py-1.5 text-sm font-medium text-white hover:bg-blue-800"
              >
                Save Changes
              </button>
            </form>
          )}
        </div>
      </div>

      {/* About Section */}
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">About</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">{user.about}</p>
      </section>

      {/* Experience Section */}
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Experience</h2>
        <div className="mt-4 space-y-4">
          {user.experiences.map((exp) => (
            <div key={exp.id} className="flex gap-3 border-b border-slate-100 pb-4 last:border-none last:pb-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-slate-100 text-slate-600">
                <Briefcase size={18} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">{exp.title}</h3>
                <p className="text-xs font-medium text-slate-700">{exp.company}</p>
                <p className="text-xs text-slate-500">
                  {exp.startDate} – {exp.endDate} · {exp.location}
                </p>
                <p className="mt-1.5 text-xs text-slate-600">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Education</h2>
        <div className="mt-4 space-y-3">
          {user.education.map((edu) => (
            <div key={edu.id} className="flex gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-slate-100 text-slate-600">
                <GraduationCap size={18} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">{edu.school}</h3>
                <p className="text-xs text-slate-700">
                  {edu.degree}, {edu.field}
                </p>
                <p className="text-xs text-slate-500">{edu.years}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-slate-900">Skills</h2>
          <form onSubmit={handleAddSkill} className="flex gap-2">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Add skill (e.g. Redis)"
              className="rounded-full border border-slate-300 px-3 py-1 text-xs outline-none focus:border-blue-600"
            />
            <button
              type="submit"
              className="flex items-center gap-1 rounded-full bg-blue-700 px-3 py-1 text-xs font-medium text-white hover:bg-blue-800"
            >
              <Plus size={14} /> Add
            </button>
          </form>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {user.skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-800"
            >
              {skill}
              <button
                type="button"
                onClick={() => removeSkill(skill)}
                className="text-slate-400 hover:text-red-600"
              >
                <X size={12} />
              </button>
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
