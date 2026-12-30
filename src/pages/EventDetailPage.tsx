import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { SEASON_1_HIGHLIGHTS, SEASON_2_POSTER_HIGHLIGHTS, SEMINAR_PHOTOS } from '../data/defaultContent';
import { SafeImage } from '../components/SafeImage';
import { RevealOnScroll } from '../components/RevealOnScroll';

export function EventDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { content } = useAcademy();
  const eventItem = content.events.find((e) => e.slug === slug);

  if (!eventItem) {
    return (
      <div className="max-w-3xl mx-auto px-5 sm:px-6 py-20 text-center">
        <h1 className="text-3xl font-semibold text-[#101C35]">Event not found</h1>
        <p className="mt-3 text-[#26354D]">
          The event you requested is not available in our archive.
        </p>
        <Link
          to="/events"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#101C35] hover:bg-[#26354D] rounded-md"
        >
          <ArrowLeft className="w-4 h-4 text-[#C5A15B]" aria-hidden="true" />
          <span>Back to Events</span>
        </Link>
      </div>
    );
  }

  const isSeminar = eventItem.slug === 'educational-seminars-and-community-stem';
  const isSeason1 = eventItem.slug === 'stem-olympiad-season-1';
  const isSeason2 = eventItem.slug === 'stem-olympiad-season-2';

  return (
    <div>
      <section className="bg-[#101C35] text-white border-b border-[#26354D] py-12 lg:py-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
          <Link
            to="/events"
            className="hero-enter inline-flex items-center gap-1.5 text-sm font-medium text-[#D9DEE7] hover:text-[#C5A15B] mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All Events &amp; Seminars</span>
          </Link>

          <header>
            <p className="hero-enter-1 text-sm font-medium text-[#C5A15B] mb-3">
              {eventItem.location} · {eventItem.dateLabel}
            </p>
            <h1
              className="hero-enter-2 font-display font-normal tracking-tight text-white leading-[1.16]"
              style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)' }}
            >
              {eventItem.title}
            </h1>
          </header>
        </div>
      </section>

      <article className="py-12 lg:py-18 bg-[#F6F7FA]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
          {eventItem.imageUrl.trim() && (
            <figure className="rounded-xl overflow-hidden border border-[#D9DEE7] bg-white mb-10">
              <div className={isSeason2 ? 'bg-[#0C1D42] p-4 sm:p-6' : isSeason1 ? 'bg-[#F4F6FA] p-3' : ''}>
                <SafeImage
                  src={eventItem.imageUrl}
                  alt={eventItem.imageStatusNote || eventItem.title}
                  aspectClass={
                    isSeason2
                      ? 'aspect-[3/4] max-h-[680px] mx-auto'
                      : isSeason1
                        ? 'aspect-[1284/865]'
                        : 'aspect-[4/3] sm:aspect-[16/10]'
                  }
                  containerBgClass={
                    isSeason2 ? 'bg-[#0C1D42]' : isSeason1 ? 'bg-[#F4F6FA]' : 'bg-[#101C35]/5'
                  }
                  className={
                    isSeason1 || isSeason2
                      ? 'w-full h-full object-contain'
                      : 'w-full h-full object-cover object-center'
                  }
                  loading="eager"
                  fallbackTitle={eventItem.title}
                  fallbackNote=""
                />
              </div>
              {eventItem.imageStatusNote && (
                <figcaption className="px-5 py-3.5 text-sm italic text-[#4E5D75] border-t border-[#D9DEE7]">
                  {eventItem.imageStatusNote}
                </figcaption>
              )}
            </figure>
          )}

          {/* Season 2 Key Facts from the Blue Announcement Poster */}
          {isSeason2 && (
            <div className="mb-10 bg-white border border-[#D9DEE7] rounded-xl p-6 sm:p-8">
              <p className="text-sm font-semibold text-[#7F5F21] mb-4">
                Official Event Highlights
              </p>
              <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {SEASON_2_POSTER_HIGHLIGHTS.map((item) => (
                  <div key={item.label} className="border-t border-[#D9DEE7] pt-3">
                    <dt className="text-xs font-medium text-[#4E5D75]">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-base font-semibold text-[#101C35]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 bg-white border border-[#D9DEE7] rounded-xl p-7 sm:p-10 space-y-4 text-base sm:text-[17px] text-[#26354D] leading-[1.75] whitespace-pre-line">
              {eventItem.description}
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-[#D9DEE7] rounded-xl p-6">
                <h2 className="font-sans text-sm font-semibold text-[#101C35] mb-3">
                  Collaborating Organisations
                </h2>
                <ul className="space-y-2 text-sm text-[#26354D]">
                  {eventItem.collaborators.map((org) => (
                    <li key={org}>{org}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#101C35] text-white border border-[#C5A15B]/50 rounded-xl p-6">
                <h2 className="font-sans text-sm font-semibold text-[#C5A15B] mb-2">
                  STEM Olympiad
                </h2>
                <p className="text-sm text-[#D9DEE7] leading-relaxed mb-4">
                  {isSeason2
                    ? 'Registration is open now. Review categories, prizes, and forms on the STEM Olympiad page.'
                    : 'Explore competition categories, activities, prizes, and registration details.'}
                </p>
                <div className="flex flex-col items-start gap-3">
                  <Link
                    to="/olympiad"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#C5A15B] transition-colors"
                  >
                    <span>View STEM Olympiad Page</span>
                    <ArrowRight className="w-4 h-4 text-[#C5A15B]" aria-hidden="true" />
                  </Link>
                  {isSeason2 && (
                    <a
                      href={content.olympiad.registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 justify-center px-4 py-2 text-sm font-semibold text-[#101C35] bg-[#C5A15B] hover:bg-[#B58F48] rounded-md transition-colors"
                    >
                      <span>Register Now</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </aside>
          </div>

          {/* Season 1 Silver Award Winners & Medal Photo Gallery */}
          {isSeason1 && (
            <section className="mt-14 pt-12 border-t border-[#D9DEE7]">
              <RevealOnScroll>
                <div className="max-w-2xl mb-8">
                  <p className="text-sm font-medium text-[#7F5F21] mb-2">
                    Season 1 Recognition
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-normal text-[#101C35]">
                    Silver Award Winners &amp; Official Certificate
                  </h2>
                  <p className="mt-2.5 text-base text-[#26354D] leading-relaxed">
                    Award recipients from the STEM Quiz Competition 2026 organised by Robo Kids Academy in collaboration with Urdhogami Aerospace.
                  </p>
                </div>
              </RevealOnScroll>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {SEASON_1_HIGHLIGHTS.map((item, idx) => (
                  <RevealOnScroll key={item.id} delayMs={idx * 80}>
                    <figure className="h-full bg-white border border-[#D9DEE7] rounded-xl overflow-hidden flex flex-col card-lift hover:border-[#C5A15B]">
                      <div className={`${item.matClass} p-2 border-b border-[#D9DEE7]`}>
                        <SafeImage
                          src={item.imageUrl}
                          alt={item.caption}
                          aspectClass="aspect-[3/4]"
                          containerBgClass={item.matClass}
                          className="w-full h-full object-contain"
                          fallbackTitle={item.title}
                          fallbackNote=""
                        />
                      </div>
                      <figcaption className="p-5 flex-1 flex flex-col">
                        <p className="text-xs font-medium text-[#7F5F21] mb-1.5">
                          {item.subtitle}
                        </p>
                        <h3 className="text-lg font-normal text-[#101C35]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#26354D] leading-relaxed">
                          {item.caption}
                        </p>
                      </figcaption>
                    </figure>
                  </RevealOnScroll>
                ))}
              </div>
            </section>
          )}

          {/* Palashbari Seminar Photo Gallery */}
          {isSeminar && (
            <section className="mt-14 pt-12 border-t border-[#D9DEE7]">
              <RevealOnScroll>
                <div className="max-w-2xl mb-8">
                  <p className="text-sm font-medium text-[#7F5F21] mb-2">
                    Seminar Photographs
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-normal text-[#101C35]">
                    Inside the Palashbari, Gaibandha Session
                  </h2>
                  <p className="mt-2.5 text-base text-[#26354D] leading-relaxed">
                    Moments from the joint seminar conducted by Scientific Knowledge of Bangladesh (SKBD), Sylhet Robotics Club, and Robo Kids Academy.
                  </p>
                </div>
              </RevealOnScroll>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                {SEMINAR_PHOTOS.map((photo, idx) => (
                  <RevealOnScroll key={photo.id} delayMs={idx * 70}>
                    <figure className="h-full bg-white border border-[#D9DEE7] rounded-xl overflow-hidden flex flex-col card-lift hover:border-[#C5A15B]">
                      <div className="border-b border-[#D9DEE7] overflow-hidden">
                        <SafeImage
                          src={photo.imageUrl}
                          alt={photo.caption}
                          aspectClass="aspect-[4/3]"
                          className="w-full h-full object-cover object-center"
                          fallbackTitle={photo.title}
                          fallbackNote=""
                        />
                      </div>
                      <figcaption className="p-5 flex-1 flex flex-col">
                        <h3 className="text-lg font-normal text-[#101C35]">
                          {photo.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#26354D] leading-relaxed">
                          {photo.caption}
                        </p>
                      </figcaption>
                    </figure>
                  </RevealOnScroll>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </div>
  );
}
