import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import type {
  ContactConfig,
  GalleryCategory,
  GalleryItem,
  OlympiadConfig,
} from '../../types/academy';
import { isSafeAssetUrl, sanitizeSlug } from '../../utils/validation';
import {
  deleteGalleryItem,
  saveContactConfig,
  saveGalleryItem,
  saveOlympiadConfig,
} from '../../services/academyService';

interface Props {
  olympiad: OlympiadConfig;
  contact: ContactConfig;
  gallery: GalleryItem[];
  onSaved: () => Promise<void>;
}

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Seminars',
  'STEM Events',
  'Posters',
  'Robotics',
  'Programming',
  'Electronics',
];

export function OlympiadGalleryContactEditor({ olympiad, contact, gallery, onSaved }: Props) {
  const [olympiadDraft, setOlympiadDraft] = useState<OlympiadConfig>(olympiad);
  const [contactDraft, setContactDraft] = useState<ContactConfig>(contact);
  const [newGallery, setNewGallery] = useState<GalleryItem>({
    id: '',
    title: '',
    category: 'Seminars',
    caption: '',
    imageUrl: '',
    isIllustrative: false,
    sortOrder: gallery.length + 1,
  });
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [busy, setBusy] = useState('');

  async function handleSaveOlympiad() {
    setStatus(null);
    if (
      !isSafeAssetUrl(olympiadDraft.registrationUrl) ||
      !isSafeAssetUrl(olympiadDraft.ambassadorUrl) ||
      !isSafeAssetUrl(olympiadDraft.clubPartnerUrl)
    ) {
      setStatus({ type: 'err', text: 'All Olympiad URLs must start with https://.' });
      return;
    }
    setBusy('olympiad');
    try {
      await saveOlympiadConfig(olympiadDraft);
      await onSaved();
      setStatus({ type: 'ok', text: 'Saved STEM Olympiad settings and URLs.' });
    } catch {
      setStatus({ type: 'err', text: 'Failed to save Olympiad configuration.' });
    } finally {
      setBusy('');
    }
  }

  async function handleSaveContact() {
    setStatus(null);
    setBusy('contact');
    try {
      await saveContactConfig(contactDraft);
      await onSaved();
      setStatus({ type: 'ok', text: 'Saved contact details.' });
    } catch {
      setStatus({ type: 'err', text: 'Failed to save contact details.' });
    } finally {
      setBusy('');
    }
  }

  async function handleAddGallery() {
    setStatus(null);
    if (!newGallery.title.trim()) {
      setStatus({ type: 'err', text: 'Please enter a title for the gallery item.' });
      return;
    }
    if (!isSafeAssetUrl(newGallery.imageUrl)) {
      setStatus({ type: 'err', text: 'Image URL must be https:// or a relative /path.' });
      return;
    }
    setBusy('gallery');
    try {
      await saveGalleryItem({
        ...newGallery,
        id: sanitizeSlug(newGallery.title) || `gallery-${Date.now()}`,
      });
      await onSaved();
      setNewGallery({
        id: '',
        title: '',
        category: 'Seminars',
        caption: '',
        imageUrl: '',
        isIllustrative: false,
        sortOrder: gallery.length + 2,
      });
      setStatus({ type: 'ok', text: 'Added gallery item.' });
    } catch {
      setStatus({ type: 'err', text: 'Failed to save gallery item.' });
    } finally {
      setBusy('');
    }
  }

  async function handleDeleteGallery(id: string) {
    setBusy(id);
    try {
      await deleteGalleryItem(id);
      await onSaved();
      setStatus({ type: 'ok', text: 'Removed gallery item.' });
    } catch {
      setStatus({ type: 'err', text: 'Could not delete gallery item.' });
    } finally {
      setBusy('');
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

      {/* STEM Olympiad Config */}
      <section className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
        <h3 className="text-lg font-bold text-slate-900">STEM Olympiad &amp; Form URLs</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Event Name</label>
            <input
              type="text"
              value={olympiadDraft.eventName}
              onChange={(e) => setOlympiadDraft({ ...olympiadDraft, eventName: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Individual Fee</label>
            <input
              type="text"
              value={olympiadDraft.individualFee}
              onChange={(e) => setOlympiadDraft({ ...olympiadDraft, individualFee: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Team Registration Fee</label>
          <input
            type="text"
            value={olympiadDraft.teamFee}
            onChange={(e) => setOlympiadDraft({ ...olympiadDraft, teamFee: e.target.value })}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Registration Form URL</label>
          <input
            type="url"
            value={olympiadDraft.registrationUrl}
            onChange={(e) => setOlympiadDraft({ ...olympiadDraft, registrationUrl: e.target.value })}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg font-mono"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Campus Ambassador Form URL</label>
          <input
            type="url"
            value={olympiadDraft.ambassadorUrl}
            onChange={(e) => setOlympiadDraft({ ...olympiadDraft, ambassadorUrl: e.target.value })}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg font-mono"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Club Partner Registration URL</label>
          <input
            type="url"
            value={olympiadDraft.clubPartnerUrl}
            onChange={(e) => setOlympiadDraft({ ...olympiadDraft, clubPartnerUrl: e.target.value })}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg font-mono"
          />
        </div>
        <button
          type="button"
          disabled={busy === 'olympiad'}
          onClick={handleSaveOlympiad}
          className="px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 rounded-lg"
        >
          {busy === 'olympiad' ? 'Saving...' : 'Save Olympiad Settings'}
        </button>
      </section>

      {/* Contact Details */}
      <section className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
        <h3 className="text-lg font-bold text-slate-900">Contact Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">WhatsApp Display Text</label>
            <input
              type="text"
              value={contactDraft.whatsappDisplay}
              onChange={(e) => setContactDraft({ ...contactDraft, whatsappDisplay: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">WhatsApp Digits (international)</label>
            <input
              type="text"
              value={contactDraft.whatsappNumber}
              onChange={(e) => setContactDraft({ ...contactDraft, whatsappNumber: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Verified Email (optional)</label>
            <input
              type="email"
              value={contactDraft.email}
              placeholder="Leave blank if none published"
              onChange={(e) => setContactDraft({ ...contactDraft, email: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Office Address (optional)</label>
            <input
              type="text"
              value={contactDraft.officeAddress}
              placeholder="Leave blank if none published"
              onChange={(e) => setContactDraft({ ...contactDraft, officeAddress: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
            />
          </div>
        </div>
        <button
          type="button"
          disabled={busy === 'contact'}
          onClick={handleSaveContact}
          className="px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 rounded-lg"
        >
          {busy === 'contact' ? 'Saving...' : 'Save Contact Details'}
        </button>
      </section>

      {/* Gallery Management */}
      <section className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
        <h3 className="text-lg font-bold text-slate-900">Gallery Photographs</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Title</label>
            <input
              type="text"
              value={newGallery.title}
              onChange={(e) => setNewGallery({ ...newGallery, title: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Category</label>
            <select
              value={newGallery.category}
              onChange={(e) =>
                setNewGallery({ ...newGallery, category: e.target.value as GalleryCategory })
              }
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
            >
              {GALLERY_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Image URL</label>
          <input
            type="text"
            value={newGallery.imageUrl}
            placeholder="https://... (hosted cropped photo)"
            onChange={(e) => setNewGallery({ ...newGallery, imageUrl: e.target.value })}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Caption</label>
          <input
            type="text"
            value={newGallery.caption}
            onChange={(e) => setNewGallery({ ...newGallery, caption: e.target.value })}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
          />
        </div>
        <button
          type="button"
          disabled={busy === 'gallery'}
          onClick={handleAddGallery}
          className="px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 rounded-lg"
        >
          {busy === 'gallery' ? 'Adding...' : 'Add Gallery Item'}
        </button>

        <ul className="divide-y divide-slate-200 pt-3">
          {gallery.map((item) => (
            <li key={item.id} className="py-3 flex items-center justify-between gap-4 text-sm">
              <div className="min-w-0">
                <p className="font-medium text-slate-900 truncate">{item.title}</p>
                <p className="text-xs text-slate-500">
                  {item.category} · {item.imageUrl ? 'Image linked' : 'Placeholder awaiting upload'}
                </p>
              </div>
              <button
                type="button"
                disabled={busy === item.id}
                onClick={() => handleDeleteGallery(item.id)}
                aria-label={`Remove ${item.title}`}
                className="p-2 text-slate-500 hover:text-red-700 hover:bg-red-50 rounded-lg"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
