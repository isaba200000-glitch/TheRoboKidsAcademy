import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { SafeImage } from '../components/SafeImage';
import { RevealOnScroll } from '../components/RevealOnScroll';

export function EventsPage() {
  const { content } = useAcademy();

  return (
    <div>
      <section className="bg-[#101C35] text-white border-b border-[#26354D] py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <p className="hero-enter text-sm font-medium text-[#C5A15B] mb-3">
            Events &amp; Seminars
          </p>
          <h1
            className="hero-enter-1 font-display font-normal tracking-tight text-white max-w-3xl leading-[1.16]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
          >
            Educational Seminars and Community STEM Activities
          </h1>
          <p className="hero-enter-2 mt-4 text-base sm:text-lg text-[#D9DEE7] leading-relaxed max-w-2xl">
            Educational Seminars and Community STEM Activities of Robo Kids Academy and Sylhet Robotics Club in collaboration with Scientific Knowledge of Bangladesh.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-22 bg-[#F6F7FA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
          {content.events.map((eventItem, idx) => {
            const isSeason1 = eventItem.slug === 'stem-olympiad-season-1';
            const isSeason2 = eventItem.slug === 'stem-olympiad-season-2';
            const hasImage = Boolean(eventItem.imageUrl.trim());
            return (
              <RevealOnScroll key={eventItem.id} delayMs={idx * 70}>
                <article
                  className={`group rounded-xl overflow-hidden border card-lift ${
                    isSeason2
                      ? 'bg-[#101C35] text-white border-[#C5A15B]/60'
                      : 'bg-white text-[#101C35] border-[#D9DEE7] hover:border-[#C5A15B]'
                  }`}
                >
                  <div className={hasImage ? 'grid grid-cols-1 lg:grid-cols-12 items-stretch' : ''}>
                    {hasImage && (
                      <div
                        className={`lg:col-span-5 border-b lg:border-b-0 lg:border-r flex items-center justify-center overflow-hidden ${
                          isSeason2
                            ? 'bg-[#0C1D42] border-[#26354D] p-4'
                            : isSeason1
                              ? 'bg-[#F4F6FA] border-[#D9DEE7] p-3'
                              : 'bg-[#101C35]/5 border-[#D9DEE7]'
                        }`}
                      >
                        <SafeImage
                          src={eventItem.imageUrl}
                          alt={eventItem.imageStatusNote || eventItem.title}
                          aspectClass={
                            isSeason2
                              ? 'aspect-[3/4] max-h-[480px] mx-auto'
                              : isSeason1
                                ? 'aspect-[16/10]'
                                : 'aspect-[4/3] lg:aspect-auto lg:h-full'
                          }
                          containerBgClass={
                            isSeason2 ? 'bg-[#0C1D42]' : isSeason1 ? 'bg-[#F4F6FA]' : 'bg-[#101C35]/5'
                          }
                          className={
                            isSeason1 || isSeason2
                              ? 'w-full h-full object-contain'
                              : 'w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]'
                          }
                          fallbackTitle={eventItem.title}
                          fallbackNote=""
                        />
                      </div>
                    )}

                    <div className={`${hasImage ? 'lg:col-span-7' : ''} p-7 sm:p-10 flex flex-col justify-between`}>
                      <div>
                        <p
                          className={`text-sm font-medium mb-2.5 ${
                            isSeason2 ? 'text-[#C5A15B]' : 'text-[#7F5F21]'
                          }`}
                        >
                          {eventItem.location} · {eventItem.dateLabel}
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-semibold leading-snug">
                          {eventItem.title}
                        </h2>
                        <p
                          className={`mt-3.5 text-base leading-[1.7] max-w-3xl ${
                            isSeason2 ? 'text-[#D9DEE7]' : 'text-[#26354D]'
                          }`}
                        >
                          {eventItem.summary}
                        </p>

                        {eventItem.collaborators.length > 0 && (
                          <div
                            className={`mt-6 pt-5 border-t ${
                              isSeason2 ? 'border-[#26354D]' : 'border-[#D9DEE7]'
                            }`}
                          >
                            <p
                              className={`text-xs font-semibold ${
                                isSeason2 ? 'text-[#C5A15B]' : 'text-[#4E5D75]'
                              }`}
                            >
                              Organising &amp; Collaborating Bodies
                            </p>
                            <p
                              className={`mt-1.5 text-sm ${
                                isSeason2 ? 'text-white' : 'text-[#101C35]'
                              }`}
                            >
                              {eventItem.collaborators.join(' · ')}
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-4">
                        <Link
                          to={`/events/${eventItem.slug}`}
                          className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
                            isSeason2
                              ? 'text-white bg-[#26354D] border border-[#D9DEE7]/30 hover:border-white'
                              : 'text-white bg-[#101C35] hover:bg-[#26354D]'
                          }`}
                        >
                          <span>{isSeason1 ? 'View Winners & Full Details' : 'Read Full Event Details'}</span>
                          <ArrowRight className="w-4 h-4 text-[#C5A15B]" aria-hidden="true" />
                        </Link>
                        {isSeason2 && (
                          <>
                            <a
                              href={content.olympiad.registrationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-[#101C35] bg-[#C5A15B] hover:bg-[#B58F48] rounded-md transition-colors whitespace-nowrap"
                            >
                              <span>Register Now</span>
                              <ExternalLink className="w-4 h-4" aria-hidden="true" />
                            </a>
                            <Link
                              to="/olympiad"
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C5A15B] hover:text-white underline underline-offset-4 whitespace-nowrap transition-colors"
                            >
                              <span>View STEM Olympiad Page</span>
                            </Link>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}

          {/* Connected STEM Olympiad Feature Banner */}
          <RevealOnScroll>
            <article className="bg-[#26354D] text-white rounded-xl p-8 sm:p-10 border border-[#C5A15B]/50 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#C5A15B] mb-2">
                  Registration Open
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                  {content.olympiad.eventName}
                </h2>
                <p className="mt-3 text-base text-[#D9DEE7] leading-relaxed">
                  {content.olympiad.subtitle}. Compete in STEM Quiz or Project Showcasing across Primary, Secondary, and Higher Secondary categories.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  to="/olympiad"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#101C35] bg-white hover:bg-[#F6F7FA] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>View Olympiad Page</span>
                  <ArrowRight className="w-4 h-4 text-[#101C35]" aria-hidden="true" />
                </Link>
                <a
                  href={content.olympiad.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-semibold text-[#101C35] bg-[#C5A15B] hover:bg-[#B58F48] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Register</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
