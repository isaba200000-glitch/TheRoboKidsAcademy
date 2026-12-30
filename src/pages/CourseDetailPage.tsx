import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, MessageCircle } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { SafeImage } from '../components/SafeImage';
import { formatCourseFee, formatWhatsAppUrl } from '../utils/validation';

export function CourseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { content } = useAcademy();
  const course = content.courses.find((c) => c.slug === slug);

  if (!course) {
    return (
      <div className="max-w-3xl mx-auto px-5 sm:px-6 py-20 text-center">
        <h1 className="text-3xl font-bold text-[#101C35]">Course not found</h1>
        <p className="mt-3 text-[#26354D]">
          The course you requested could not be found in our catalogue.
        </p>
        <Link
          to="/courses"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#101C35] hover:bg-[#26354D] rounded-md"
        >
          <ArrowLeft className="w-4 h-4 text-[#C5A15B]" aria-hidden="true" />
          <span>Back to Courses</span>
        </Link>
      </div>
    );
  }

  const whatsappUrl = formatWhatsAppUrl(
    content.contact.whatsappNumber,
    `Hello Robo Kids Academy, I would like to enquire about the ${course.name} course.`
  );

  return (
    <div>
      <section className="bg-[#101C35] text-white border-b border-[#26354D] py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D9DEE7] hover:text-[#C5A15B] mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All Courses</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="hero-enter text-sm font-medium text-[#C5A15B] mb-2">
                Course Detail
              </p>
              <h1
                className="hero-enter-1 font-display font-normal tracking-tight text-white leading-[1.14]"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)' }}
              >
                {course.name}
              </h1>
              <p className="hero-enter-2 mt-4 text-base sm:text-lg text-[#D9DEE7] leading-relaxed max-w-2xl">
                {course.description}
              </p>

              <dl className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-[#26354D]">
                <div>
                  <dt className="text-xs text-[#D9DEE7]/75">Course Fee</dt>
                  <dd className="mt-1 tabular-nums text-base font-semibold text-white">
                    {formatCourseFee(course.feeAmount, course.feeBasis)}
                  </dd>
                  {course.feeBasis === 'per month' && (
                    <dd className="text-xs text-[#C5A15B] mt-0.5">Monthly fee</dd>
                  )}
                  {course.feeBasis === 'unspecified' && (
                    <dd className="text-xs text-[#D9DEE7]/70 mt-0.5">Confirm fee basis on enquiry</dd>
                  )}
                </div>
                <div>
                  <dt className="text-xs text-[#D9DEE7]/75">Duration</dt>
                  <dd className="mt-1 tabular-nums text-base font-semibold text-white">
                    {course.duration}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#D9DEE7]/75">Instructor</dt>
                  <dd className="mt-1 text-base font-semibold text-white">
                    <Link
                      to="/teachers"
                      className="hover:text-[#C5A15B] underline decoration-[#C5A15B]/60 underline-offset-4 transition-colors"
                    >
                      {course.teacherName}
                    </Link>
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to={`/contact?type=course&course=${encodeURIComponent(course.name)}`}
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#101C35] bg-[#C5A15B] hover:bg-[#B58F48] rounded-md transition-colors whitespace-nowrap"
                >
                  Enquire or Enrol
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#26354D]/40 border border-[#D9DEE7]/40 hover:border-white hover:bg-[#26354D] rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A15B]" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full rounded-lg overflow-hidden border border-[#C5A15B]/40 bg-[#26354D]">
                <SafeImage
                  src={course.imageUrl}
                  alt={course.imageCaption || `${course.name} visual`}
                  aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                  fallbackTitle={course.name}
                  fallbackNote="Course photograph can be updated in Admin CMS."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F6F7FA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <div className="w-10 h-[2px] bg-[#C5A15B] mb-3" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-[#101C35] mb-6">
              What Students Will Learn
            </h2>
            <ul className="bg-white border border-[#D9DEE7] rounded-lg divide-y divide-[#D9DEE7]">
              {course.topics.map((topic, index) => (
                <li
                  key={`${topic}-${index}`}
                  className="px-5 py-4 flex items-start gap-3.5 text-sm sm:text-base text-[#26354D]"
                >
                  <Check className="w-4 h-4 text-[#C5A15B] mt-1 shrink-0" aria-hidden="true" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <article className="bg-white border border-[#D9DEE7] rounded-lg p-6">
              <h2 className="text-lg font-bold text-[#101C35]">Who This Course Is For</h2>
              <p className="mt-2.5 text-sm text-[#26354D] leading-relaxed">{course.audience}</p>
            </article>

            <article className="bg-white border border-[#D9DEE7] rounded-lg p-6">
              <h2 className="text-lg font-bold text-[#101C35]">Learning Approach</h2>
              <p className="mt-2.5 text-sm text-[#26354D] leading-relaxed">
                {course.learningApproach}
              </p>
            </article>

            <article className="bg-[#101C35] text-white border border-[#C5A15B]/50 rounded-lg p-6">
              <h2 className="text-lg font-bold text-white">Questions about enrolment?</h2>
              <p className="mt-2 text-sm text-[#D9DEE7] leading-relaxed">
                Contact us with your student’s class level and preferred course, and we will share current schedule and enrolment guidance.
              </p>
              <Link
                to={`/contact?type=course&course=${encodeURIComponent(course.name)}`}
                className="mt-4 inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#101C35] bg-[#C5A15B] hover:bg-[#B58F48] rounded-md transition-colors"
              >
                Open Enquiry Form
              </Link>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
