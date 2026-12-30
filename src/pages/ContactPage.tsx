import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, ExternalLink, MessageCircle } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { submitEnquiry } from '../services/academyService';
import type { EnquiryType } from '../types/academy';
import {
  formatWhatsAppUrl,
  validateEnquiryForm,
  type ValidationErrors,
} from '../utils/validation';

export function ContactPage() {
  const { content } = useAcademy();
  const [searchParams] = useSearchParams();

  const initialTypeParam = searchParams.get('type');
  const initialType: EnquiryType =
    initialTypeParam === 'partnership' || initialTypeParam === 'general'
      ? initialTypeParam
      : 'course';

  const [enquiryType, setEnquiryType] = useState<EnquiryType>(initialType);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [course, setCourse] = useState(
    searchParams.get('course') || content.courses[0]?.name || 'Robotics'
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedId, setSubmittedId] = useState('');

  useEffect(() => {
    const paramCourse = searchParams.get('course');
    if (paramCourse) setCourse(paramCourse);
  }, [searchParams]);

  const waUrl = formatWhatsAppUrl(
    content.contact.whatsappNumber,
    'Hello Robo Kids Academy, I would like to enquire about your courses, seminars, or STEM Olympiad.'
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError('');
    setSubmittedId('');

    const payload = {
      enquiryType,
      name,
      contact,
      course: enquiryType === 'course' ? course : '',
      message,
    };

    const nextErrors = validateEnquiryForm(payload);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const id = await submitEnquiry(payload);
      setSubmittedId(id);
      setName('');
      setContact('');
      setMessage('');
    } catch {
      setSubmitError(
        'We could not submit your enquiry right now. Please try again or reach out directly on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <section className="bg-[#101C35] text-white border-b border-[#26354D] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <p className="hero-enter text-sm font-medium text-[#C5A15B] mb-3">
            Contact Us
          </p>
          <h1
            className="hero-enter-1 font-display font-normal tracking-tight text-white max-w-2xl leading-[1.16]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
          >
            Get in touch with Robo Kids Academy
          </h1>
          <p className="hero-enter-2 mt-3.5 text-base sm:text-lg text-[#D9DEE7] leading-relaxed max-w-2xl">
            Ask about course schedules, student enrolment, seminars, or institutional partnerships. We respond directly via WhatsApp or the contact details you share below.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F6F7FA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct Contact Details */}
          <div className="lg:col-span-4 space-y-6">
            <article className="bg-[#101C35] text-white rounded-lg p-7 border border-[#C5A15B]/50">
              <h2 className="text-xl font-bold text-white">Direct WhatsApp</h2>
              <p className="mt-2 text-sm text-[#D9DEE7] leading-relaxed">
                Reach Robo Kids Academy directly for fast answers regarding courses, fees, and STEM Olympiad.
              </p>
              <p className="mt-5 text-xl tabular-nums font-semibold text-[#C5A15B]">
                {content.contact.whatsappDisplay}
              </p>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#101C35] bg-[#C5A15B] hover:bg-[#B58F48] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </article>

            {(content.contact.email || content.contact.officeAddress) && (
              <article className="bg-white border border-[#D9DEE7] rounded-lg p-6 space-y-4">
                {content.contact.email && (
                  <div>
                    <h3 className="text-xs font-medium text-[#4E5D75]">Email</h3>
                    <p className="mt-1 text-sm text-[#101C35] break-all">
                      {content.contact.email}
                    </p>
                  </div>
                )}
                {content.contact.officeAddress && (
                  <div>
                    <h3 className="text-xs font-medium text-[#4E5D75]">Address</h3>
                    <p className="mt-1 text-sm text-[#101C35]">
                      {content.contact.officeAddress}
                    </p>
                  </div>
                )}
              </article>
            )}

            <article className="bg-white border border-[#D9DEE7] rounded-lg p-6">
              <h2 className="text-base font-bold text-[#101C35] mb-3">Enquiry Options</h2>
              <ul className="space-y-2 text-sm text-[#26354D] leading-relaxed">
                <li>• Course details, duration, and enrolment guidance</li>
                <li>• General questions from parents and students</li>
                <li>• School, club, and seminar partnership proposals</li>
              </ul>
            </article>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-8">
            <div className="bg-white border border-[#D9DEE7] rounded-lg p-7 sm:p-9">
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F6F7FA] rounded-md border border-[#D9DEE7] mb-7"
                role="tablist"
                aria-label="Enquiry type"
              >
                {(
                  [
                    { id: 'course', label: 'Course Enquiry' },
                    { id: 'general', label: 'General Enquiry' },
                    { id: 'partnership', label: 'Partnership Enquiry' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={enquiryType === tab.id}
                    onClick={() => {
                      setEnquiryType(tab.id);
                      setSubmittedId('');
                    }}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap ${
                      enquiryType === tab.id
                        ? 'bg-[#101C35] text-white'
                        : 'text-[#26354D] hover:text-[#101C35]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {submittedId && (
                <div
                  role="status"
                  className="mb-6 p-4 rounded-md bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-emerald-900"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="text-sm">
                    <p className="font-semibold">Enquiry received</p>
                    <p className="mt-1 text-emerald-800">
                      Thank you for contacting Robo Kids Academy. Your message has been saved securely for our team to review.
                    </p>
                  </div>
                </div>
              )}

              {submitError && (
                <div
                  role="alert"
                  className="mb-6 p-4 rounded-md bg-red-50 border border-red-200 text-sm text-red-800"
                >
                  {submitError}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-sm font-medium text-[#101C35] mb-1.5"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Student or parent name"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#101C35] bg-white border border-[#D9DEE7] rounded-md focus:border-[#101C35] transition-colors"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-contact"
                      className="block text-sm font-medium text-[#101C35] mb-1.5"
                    >
                      Contact Information <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="enquiry-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="WhatsApp / phone number or email"
                      aria-invalid={Boolean(errors.contact)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#101C35] bg-white border border-[#D9DEE7] rounded-md focus:border-[#101C35] transition-colors"
                    />
                    {errors.contact && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.contact}</p>
                    )}
                  </div>
                </div>

                {enquiryType === 'course' && (
                  <div>
                    <label
                      htmlFor="enquiry-course"
                      className="block text-sm font-medium text-[#101C35] mb-1.5"
                    >
                      Interested Course
                    </label>
                    <select
                      id="enquiry-course"
                      value={course}
                      onChange={(e) => setCourse(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#101C35] bg-white border border-[#D9DEE7] rounded-md focus:border-[#101C35]"
                    >
                      {content.courses.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                      <option value="Not sure yet">Not sure yet / Need guidance</option>
                    </select>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-sm font-medium text-[#101C35] mb-1.5"
                  >
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      enquiryType === 'partnership'
                        ? 'Share details about your school, club, or proposed seminar collaboration...'
                        : 'Tell us your class level, question, or preferred batch timing...'
                    }
                    aria-invalid={Boolean(errors.message)}
                    className="w-full px-3.5 py-2.5 text-sm text-[#101C35] bg-white border border-[#D9DEE7] rounded-md focus:border-[#101C35] transition-colors"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#101C35] bg-[#C5A15B] hover:bg-[#B58F48] disabled:opacity-60 rounded-md transition-colors"
                  >
                    {submitting ? 'Sending enquiry...' : 'Submit Enquiry'}
                  </button>
                  <span className="text-xs text-[#4E5D75]">
                    All enquiries are stored privately for academy review only.
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
