import { useCallback, useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import type { EnquiryRecord, EnquiryStatus } from '../../types/academy';
import {
  deleteEnquiry,
  fetchEnquiries,
  updateEnquiryStatus,
} from '../../services/academyService';

export function EnquiriesInbox() {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const rows = await fetchEnquiries();
      setEnquiries(rows);
    } catch {
      setError('Could not load enquiries. Verify administrator permissions.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function handleStatus(id: string, next: EnquiryStatus) {
    try {
      await updateEnquiryStatus(id, next);
      setEnquiries((prev) =>
        prev.map((row) => (row.id === id ? { ...row, status: next } : row))
      );
    } catch {
      setError('Could not update enquiry status.');
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteEnquiry(id);
      setEnquiries((prev) => prev.filter((row) => row.id !== id));
    } catch {
      setError('Could not delete enquiry.');
    }
  }

  if (loading) {
    return <p className="text-sm text-slate-600">Loading submitted enquiries...</p>;
  }

  if (error) {
    return (
      <div role="alert" className="p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800">
        {error}
      </div>
    );
  }

  if (enquiries.length === 0) {
    return (
      <div className="p-8 text-center bg-[#F6F7FA] border border-[#D9DEE7] rounded-lg">
        <p className="text-sm font-medium text-[#26354D]">No enquiries submitted yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {enquiries.map((enq) => (
        <article
          key={enq.id}
          className="p-5 bg-[#F6F7FA] border border-[#D9DEE7] rounded-lg space-y-2.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-base font-semibold text-[#101C35]">{enq.name}</p>
              <p className="text-xs text-[#4E5D75] font-mono">
                {enq.enquiryType} · {enq.contact}
                {enq.course ? ` · ${enq.course}` : ''}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={enq.status}
                aria-label={`Status for ${enq.name}`}
                onChange={(e) => handleStatus(enq.id, e.target.value as EnquiryStatus)}
                className="px-2.5 py-1.5 text-xs bg-white border border-[#D9DEE7] rounded-md text-[#101C35]"
              >
                <option value="new">New</option>
                <option value="reviewed">Reviewed</option>
                <option value="resolved">Resolved</option>
              </select>
              <button
                type="button"
                aria-label={`Delete enquiry from ${enq.name}`}
                onClick={() => handleDelete(enq.id)}
                className="p-1.5 text-[#4E5D75] hover:text-red-700 hover:bg-red-50 rounded-md"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          <p className="text-sm text-[#26354D] leading-relaxed whitespace-pre-line">
            {enq.message}
          </p>
        </article>
      ))}
    </div>
  );
}
