import { useState } from 'react';
import type { CourseItem, FeeBasis } from '../../types/academy';
import { ALLOWED_FEE_BASES, isSafeAssetUrl } from '../../utils/validation';
import { saveCourse } from '../../services/academyService';

interface CoursesEditorProps {
  courses: CourseItem[];
  onSaved: () => Promise<void>;
}

export function CoursesEditor({ courses, onSaved }: CoursesEditorProps) {
  const [selectedId, setSelectedId] = useState<string>(courses[0]?.id || '');
  const current = courses.find((c) => c.id === selectedId) || courses[0];

  const [draft, setDraft] = useState<CourseItem | null>(current || null);
  const [topicsText, setTopicsText] = useState((current?.topics || []).join('\n'));
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  function selectCourse(course: CourseItem) {
    setSelectedId(course.id);
    setDraft({ ...course });
    setTopicsText(course.topics.join('\n'));
    setFeedback(null);
  }

  async function handleSave() {
    if (!draft) return;
    setFeedback(null);

    if (!isSafeAssetUrl(draft.imageUrl)) {
      setFeedback({ type: 'err', text: 'Image URL must be an https:// URL or relative /path.' });
      return;
    }

    const topics = topicsText
      .split('\n')
      .map((t) => t.trim())
      .filter(Boolean);

    if (topics.length === 0) {
      setFeedback({ type: 'err', text: 'Please include at least one syllabus topic.' });
      return;
    }

    setSaving(true);
    try {
      await saveCourse({ ...draft, topics });
      await onSaved();
      setFeedback({ type: 'ok', text: `Saved updates for ${draft.name}.` });
    } catch {
      setFeedback({ type: 'err', text: 'Could not save course changes. Verify permissions and field lengths.' });
    } finally {
      setSaving(false);
    }
  }

  if (!draft) {
    return <p className="text-sm text-slate-600">No courses loaded.</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {courses.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => selectCourse(c)}
            className={`px-3.5 py-2 text-sm font-medium rounded-md border transition-colors ${
              draft.id === c.id
                ? 'bg-[#101C35] text-white border-[#101C35]'
                : 'bg-white text-[#26354D] border-[#D9DEE7] hover:border-[#101C35]/40 hover:bg-[#F6F7FA]'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {feedback && (
        <div
          role={feedback.type === 'err' ? 'alert' : 'status'}
          className={`p-3.5 rounded-lg text-sm border ${
            feedback.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          {feedback.text}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Course Name</label>
          <input
            type="text"
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Duration</label>
          <input
            type="text"
            value={draft.duration}
            onChange={(e) => setDraft({ ...draft, duration: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Fee Amount</label>
          <input
            type="text"
            value={draft.feeAmount}
            onChange={(e) => setDraft({ ...draft, feeAmount: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg font-mono"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Fee Basis</label>
          <select
            value={draft.feeBasis}
            onChange={(e) => setDraft({ ...draft, feeBasis: e.target.value as FeeBasis })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
          >
            {ALLOWED_FEE_BASES.map((basis) => (
              <option key={basis} value={basis}>
                {basis === 'unspecified' ? 'Unspecified (show amount only)' : basis}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Teacher Name</label>
          <input
            type="text"
            value={draft.teacherName}
            onChange={(e) => setDraft({ ...draft, teacherName: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Image URL</label>
          <input
            type="text"
            value={draft.imageUrl}
            onChange={(e) => setDraft({ ...draft, imageUrl: e.target.value })}
            placeholder="https://... or /src/assets/..."
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-600 mb-1">Short Description</label>
        <textarea
          rows={2}
          value={draft.shortDescription}
          onChange={(e) => setDraft({ ...draft, shortDescription: e.target.value })}
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-600 mb-1">Full Description</label>
        <textarea
          rows={3}
          value={draft.description}
          onChange={(e) => setDraft({ ...draft, description: e.target.value })}
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-600 mb-1">
          Syllabus Topics (one per line)
        </label>
        <textarea
          rows={6}
          value={topicsText}
          onChange={(e) => setTopicsText(e.target.value)}
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg font-mono"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Who It Is For</label>
          <textarea
            rows={2}
            value={draft.audience}
            onChange={(e) => setDraft({ ...draft, audience: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Learning Approach</label>
          <textarea
            rows={2}
            value={draft.learningApproach}
            onChange={(e) => setDraft({ ...draft, learningApproach: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={handleSave}
        disabled={saving}
        className="px-5 py-2.5 text-sm font-semibold text-[#101C35] bg-[#C5A15B] hover:bg-[#B58F48] disabled:opacity-60 rounded-md transition-colors"
      >
        {saving ? 'Saving...' : `Save ${draft.name}`}
      </button>
    </div>
  );
}
