import { useState } from 'react';
import type { EventItem, FounderProfile, TeacherProfile } from '../../types/academy';
import { isSafeAssetUrl } from '../../utils/validation';
import { saveEvent, saveFounder, saveTeacher } from '../../services/academyService';

interface Props {
  teachers: TeacherProfile[];
  founders: FounderProfile[];
  events: EventItem[];
  onSaved: () => Promise<void>;
}

export function PeopleAndEventsEditor({ teachers, founders, events, onSaved }: Props) {
  const [teacherDrafts, setTeacherDrafts] = useState<TeacherProfile[]>(teachers);
  const [founderDrafts, setFounderDrafts] = useState<FounderProfile[]>(founders);
  const [eventDrafts, setEventDrafts] = useState<EventItem[]>(events);
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [savingId, setSavingId] = useState('');

  async function handleSaveTeacher(t: TeacherProfile) {
    setStatus(null);
    if (!isSafeAssetUrl(t.photoUrl)) {
      setStatus({ type: 'err', text: 'Teacher photo URL must be https:// or a relative /path.' });
      return;
    }
    setSavingId(t.id);
    try {
      await saveTeacher(t);
      await onSaved();
      setStatus({ type: 'ok', text: `Saved teacher profile: ${t.name}.` });
    } catch {
      setStatus({ type: 'err', text: 'Could not save teacher profile.' });
    } finally {
      setSavingId('');
    }
  }

  async function handleSaveFounder(f: FounderProfile) {
    setStatus(null);
    if (!isSafeAssetUrl(f.photoUrl)) {
      setStatus({ type: 'err', text: 'Founder photo URL must be https:// or a relative /path.' });
      return;
    }
    setSavingId(f.id);
    try {
      await saveFounder(f);
      await onSaved();
      setStatus({ type: 'ok', text: `Saved founder profile: ${f.name}.` });
    } catch {
      setStatus({ type: 'err', text: 'Could not save founder profile.' });
    } finally {
      setSavingId('');
    }
  }

  async function handleSaveEvent(ev: EventItem) {
    setStatus(null);
    if (!isSafeAssetUrl(ev.imageUrl)) {
      setStatus({ type: 'err', text: 'Event image URL must be https:// or a relative /path.' });
      return;
    }
    setSavingId(ev.id);
    try {
      await saveEvent(ev);
      await onSaved();
      setStatus({ type: 'ok', text: `Saved event: ${ev.title}.` });
    } catch {
      setStatus({ type: 'err', text: 'Could not save event details.' });
    } finally {
      setSavingId('');
    }
  }

  return (
    <div className="space-y-10">
      {status && (
        <div
          role={status.type === 'err' ? 'alert' : 'status'}
          className={`p-3.5 rounded-lg text-sm border ${
            status.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          {status.text}
        </div>
      )}

      {/* Teachers */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-[#101C35]">Teachers</h3>
        {teacherDrafts.map((t, idx) => (
          <div key={t.id} className="p-5 bg-[#F6F7FA] border border-[#D9DEE7] rounded-lg space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Name</label>
                <input
                  type="text"
                  value={t.name}
                  onChange={(e) => {
                    const next = [...teacherDrafts];
                    next[idx] = { ...t, name: e.target.value };
                    setTeacherDrafts(next);
                  }}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Verified Photo URL
                </label>
                <input
                  type="text"
                  value={t.photoUrl}
                  placeholder="https://..."
                  onChange={(e) => {
                    const next = [...teacherDrafts];
                    next[idx] = { ...t, photoUrl: e.target.value };
                    setTeacherDrafts(next);
                  }}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Teaching Summary
              </label>
              <textarea
                rows={2}
                value={t.summary}
                onChange={(e) => {
                  const next = [...teacherDrafts];
                  next[idx] = { ...t, summary: e.target.value };
                  setTeacherDrafts(next);
                }}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Verified Biography (optional)
              </label>
              <textarea
                rows={2}
                value={t.bio}
                onChange={(e) => {
                  const next = [...teacherDrafts];
                  next[idx] = { ...t, bio: e.target.value };
                  setTeacherDrafts(next);
                }}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
              />
            </div>
            <button
              type="button"
              disabled={savingId === t.id}
              onClick={() => handleSaveTeacher(t)}
              className="px-4 py-2 text-sm font-semibold text-[#101C35] bg-[#C5A15B] hover:bg-[#B58F48] disabled:opacity-60 rounded-md"
            >
              {savingId === t.id ? 'Saving...' : `Save ${t.name}`}
            </button>
          </div>
        ))}
      </section>

      {/* Founders */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-[#101C35]">Founders</h3>
        {founderDrafts.map((f, idx) => (
          <div key={f.id} className="p-5 bg-[#F6F7FA] border border-[#D9DEE7] rounded-lg space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Name</label>
                <input
                  type="text"
                  value={f.name}
                  onChange={(e) => {
                    const next = [...founderDrafts];
                    next[idx] = { ...f, name: e.target.value };
                    setFounderDrafts(next);
                  }}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Verified Photo URL
                </label>
                <input
                  type="text"
                  value={f.photoUrl}
                  placeholder="https://..."
                  onChange={(e) => {
                    const next = [...founderDrafts];
                    next[idx] = { ...f, photoUrl: e.target.value };
                    setFounderDrafts(next);
                  }}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Verified Biography (optional)
              </label>
              <textarea
                rows={2}
                value={f.bio}
                onChange={(e) => {
                  const next = [...founderDrafts];
                  next[idx] = { ...f, bio: e.target.value };
                  setFounderDrafts(next);
                }}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
              />
            </div>
            <button
              type="button"
              disabled={savingId === f.id}
              onClick={() => handleSaveFounder(f)}
              className="px-4 py-2 text-sm font-semibold text-[#101C35] bg-[#C5A15B] hover:bg-[#B58F48] disabled:opacity-60 rounded-md"
            >
              {savingId === f.id ? 'Saving...' : `Save ${f.name}`}
            </button>
          </div>
        ))}
      </section>

      {/* Events */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-[#101C35]">Events &amp; Seminars</h3>
        {eventDrafts.map((ev, idx) => (
          <div key={ev.id} className="p-5 bg-[#F6F7FA] border border-[#D9DEE7] rounded-lg space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Title</label>
                <input
                  type="text"
                  value={ev.title}
                  onChange={(e) => {
                    const next = [...eventDrafts];
                    next[idx] = { ...ev, title: e.target.value };
                    setEventDrafts(next);
                  }}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Date / Status Label
                </label>
                <input
                  type="text"
                  value={ev.dateLabel}
                  onChange={(e) => {
                    const next = [...eventDrafts];
                    next[idx] = { ...ev, dateLabel: e.target.value };
                    setEventDrafts(next);
                  }}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Location</label>
                <input
                  type="text"
                  value={ev.location}
                  onChange={(e) => {
                    const next = [...eventDrafts];
                    next[idx] = { ...ev, location: e.target.value };
                    setEventDrafts(next);
                  }}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Verified Event Photo URL
                </label>
                <input
                  type="text"
                  value={ev.imageUrl}
                  placeholder="https://... (cropped seminar photo)"
                  onChange={(e) => {
                    const next = [...eventDrafts];
                    next[idx] = { ...ev, imageUrl: e.target.value };
                    setEventDrafts(next);
                  }}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Description</label>
              <textarea
                rows={4}
                value={ev.description}
                onChange={(e) => {
                  const next = [...eventDrafts];
                  next[idx] = { ...ev, description: e.target.value };
                  setEventDrafts(next);
                }}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
              />
            </div>
            <button
              type="button"
              disabled={savingId === ev.id}
              onClick={() => handleSaveEvent(ev)}
              className="px-4 py-2 text-sm font-semibold text-[#101C35] bg-[#C5A15B] hover:bg-[#B58F48] disabled:opacity-60 rounded-md"
            >
              {savingId === ev.id ? 'Saving...' : 'Save Event'}
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}
