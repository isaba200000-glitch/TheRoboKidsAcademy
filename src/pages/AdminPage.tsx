import { useState } from 'react';
import { signInWithPopup, signOut } from 'firebase/auth';
import { Database, LogOut, ShieldCheck } from 'lucide-react';
import { auth, googleProvider, isAllowedAdminEmail } from '../firebase';
import { useAcademy } from '../context/AcademyContext';
import { publishDefaultContentToFirestore } from '../services/academyService';
import { CoursesEditor } from '../components/admin/CoursesEditor';
import { PeopleAndEventsEditor } from '../components/admin/PeopleAndEventsEditor';
import { OlympiadGalleryContactEditor } from '../components/admin/OlympiadGalleryContactEditor';
import { EnquiriesInbox } from '../components/admin/EnquiriesInbox';

type AdminTab = 'courses' | 'people' | 'olympiad' | 'enquiries';

export function AdminPage() {
  const {
    content,
    refreshContent,
    user,
    authReady,
    isAdmin,
    authDeniedMessage,
    clearAuthDeniedMessage,
  } = useAcademy();
  const [tab, setTab] = useState<AdminTab>('courses');
  const [authError, setAuthError] = useState('');
  const [syncMessage, setSyncMessage] = useState('');
  const [syncing, setSyncing] = useState(false);

  async function handleSignIn() {
    setAuthError('');
    clearAuthDeniedMessage();
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      if (!isAllowedAdminEmail(credential.user.email, Boolean(credential.user.emailVerified))) {
        await signOut(auth);
        setAuthError(
          'Access denied. Only an authorised Robo Kids Academy Gmail account can access the administrator login.'
        );
      }
    } catch {
      setAuthError('Sign-in was cancelled or blocked by the browser popup blocker.');
    }
  }

  async function handlePublishDefaults() {
    setSyncMessage('');
    setSyncing(true);
    try {
      await publishDefaultContentToFirestore();
      await refreshContent();
      setSyncMessage('Initial academy content published to Firestore successfully.');
    } catch {
      setSyncMessage('Could not publish default content to Firestore.');
    } finally {
      setSyncing(false);
    }
  }

  if (!authReady) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-20 text-center text-sm text-[#26354D]">
        Checking authentication state...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-5 py-20">
        <div className="bg-white border border-[#D9DEE7] rounded-lg p-8 text-center">
          <div className="w-12 h-12 rounded-md bg-[#101C35] flex items-center justify-center mx-auto mb-4 text-[#C5A15B]">
            <ShieldCheck className="w-6 h-6" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold text-[#101C35]">Administrator CMS</h1>
          <p className="mt-2 text-sm text-[#26354D] leading-relaxed">
            Sign in with an authorised Google account to update courses, fees, teachers, events, gallery photos, STEM Olympiad URLs, and review student enquiries.
          </p>
          {(authError || authDeniedMessage) && (
            <p role="alert" className="mt-4 text-xs text-red-700 bg-red-50 border border-red-200 rounded-md p-3">
              {authError || authDeniedMessage}
            </p>
          )}
          <button
            type="button"
            onClick={handleSignIn}
            className="mt-6 w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#101C35] bg-[#C5A15B] hover:bg-[#B58F48] rounded-md transition-colors"
          >
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto px-5 py-20">
        <div className="bg-white border border-[#D9DEE7] rounded-lg p-8 text-center">
          <h1 className="text-2xl font-bold text-[#101C35]">Access Restricted</h1>
          <p className="mt-2 text-sm text-[#26354D] leading-relaxed">
            Your signed-in Google account does not have administrator permissions to edit Robo Kids Academy content.
          </p>
          <button
            type="button"
            onClick={() => void signOut(auth)}
            className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-[#101C35] border border-[#D9DEE7] hover:bg-[#F6F7FA] rounded-md"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Sign out</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#D9DEE7]">
        <div>
          <p className="text-xs font-semibold text-[#846326] mb-1">Content Management System</p>
          <h1 className="text-3xl font-bold text-[#101C35]">Robo Kids Academy Admin</h1>
          {user.email && (
            <p className="mt-1 text-xs text-[#26354D]">Signed in as {user.email}</p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={syncing}
            onClick={handlePublishDefaults}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#101C35] bg-white border border-[#D9DEE7] hover:border-[#101C35]/40 hover:bg-[#F6F7FA] rounded-md"
          >
            <Database className="w-4 h-4 text-[#C5A15B]" aria-hidden="true" />
            <span>{syncing ? 'Publishing...' : 'Initialize Database Defaults'}</span>
          </button>
          <button
            type="button"
            onClick={() => void signOut(auth)}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#26354D] hover:text-[#101C35]"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Sign out</span>
          </button>
        </div>
      </div>

      {syncMessage && (
        <div role="status" className="mt-6 p-3.5 rounded-md bg-[#101C35]/5 border border-[#D9DEE7] text-sm text-[#101C35]">
          {syncMessage}
        </div>
      )}

      <div
        className="mt-8 inline-flex flex-wrap items-center gap-1 p-1 bg-white rounded-md border border-[#D9DEE7]"
        role="tablist"
        aria-label="Admin sections"
      >
        {(
          [
            { id: 'courses', label: 'Courses & Fees' },
            { id: 'people', label: 'Teachers, Founders & Events' },
            { id: 'olympiad', label: 'Olympiad, Gallery & Contact' },
            { id: 'enquiries', label: 'Enquiries Inbox' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap ${
              tab === item.id
                ? 'bg-[#101C35] text-white'
                : 'text-[#26354D] hover:text-[#101C35]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-6 bg-white border border-[#D9DEE7] rounded-lg p-6 sm:p-8">
        {tab === 'courses' && (
          <CoursesEditor courses={content.courses} onSaved={refreshContent} />
        )}
        {tab === 'people' && (
          <PeopleAndEventsEditor
            teachers={content.teachers}
            founders={content.founders}
            events={content.events}
            onSaved={refreshContent}
          />
        )}
        {tab === 'olympiad' && (
          <OlympiadGalleryContactEditor
            olympiad={content.olympiad}
            contact={content.contact}
            gallery={content.gallery}
            onSaved={refreshContent}
          />
        )}
        {tab === 'enquiries' && <EnquiriesInbox />}
      </div>
    </div>
  );
}
