import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  MessageCircle,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { ACADEMY_ASSETS, getProfileObjectPosition } from '../data/defaultContent';
import { ProfileAvatar } from '../components/ProfileAvatar';
import { SafeImage } from '../components/SafeImage';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { formatWhatsAppUrl } from '../utils/validation';

interface ShowcaseSlide {
  id: string;
  label: string;
  title: string;
  description: string;
  imageUrl: string;
  linkTo: string;
  linkLabel: string;
  isContain: boolean;
  matClass: string;
}

const SHOWCASE_SLIDES: readonly ShowcaseSlide[] = [
  {
    id: 'quiz-poster',
    label: 'Official poster',
    title: 'Robo Kids Academy Quiz Competition',
    description:
      'Inviting school students across Junior (Grades 1–5), Teenage (Grades 6–8), and Senior (Grades 9–12) divisions to think critically, learn actively, and compete with confidence.',
    imageUrl: ACADEMY_ASSETS.quizPoster,
    linkTo: '/gallery',
    linkLabel: 'View full gallery',
    isContain: true,
    matClass: 'bg-[#F4F6FA]',
  },
  {
    id: 'palashbari-seminar',
    label: 'Community seminar',
    title: 'Educational Seminar in Palashbari, Gaibandha',
    description:
      'Organised alongside Scientific Knowledge of Bangladesh (SKBD) and Sylhet Robotics Club, introducing students to programming and the upcoming STEM Olympiad in the presence of district leadership.',
    imageUrl: ACADEMY_ASSETS.palashbariSeminar,
    linkTo: '/events/educational-seminars-and-community-stem',
    linkLabel: 'Read seminar story',
    isContain: false,
    matClass: 'bg-[#E9EDF4]',
  },
  {
    id: 'season-1-banner',
    label: 'Season 1',
    title: 'STEM Quiz Competition 2026 — Collaboration Banner',
    description:
      'Presented jointly by Robo Kids Academy and Urdhogami Aerospace, celebrating young learners across Bangladesh with official certificates and Silver Award medals.',
    imageUrl: ACADEMY_ASSETS.stemQuiz2026Banner,
    linkTo: '/events/stem-olympiad-season-1',
    linkLabel: 'View Season 1 winners',
    isContain: true,
    matClass: 'bg-[#F4F6FA]',
  },
  {
    id: 'season-2-poster',
    label: 'Registration open',
    title: 'STEM Olympiad Season 2',
    description:
      'Presented by Robo Kids Academy and Sylhet Robotics Club. Join online on 6 February 2027 across Primary, Junior, and Senior categories for the Project Showcase and STEM Quiz.',
    imageUrl: ACADEMY_ASSETS.season2Poster,
    linkTo: '/events/stem-olympiad-season-2',
    linkLabel: 'See Season 2 details',
    isContain: true,
    matClass: 'bg-[#0C1D42]',
  },
  {
    id: 'winner-wafiq',
    label: 'Award recipient',
    title: 'Wafiq Jahed Eshan — Silver Award',
    description:
      'Recognised with the Silver Award medal and official Certificate of Achievement during the STEM Quiz Competition 2026.',
    imageUrl: ACADEMY_ASSETS.season1WinnerWafiq,
    linkTo: '/events/stem-olympiad-season-1',
    linkLabel: 'See all award winners',
    isContain: true,
    matClass: 'bg-[#F2F4F7]',
  },
  {
    id: 'winner-rahabi',
    label: 'Award recipient',
    title: 'Md. Rahabi Hasan Amit — Silver Award',
    description:
      'Honoured with the Silver Award medal and official Certificate of Achievement during the STEM Quiz Competition 2026.',
    imageUrl: ACADEMY_ASSETS.season1WinnerRahabi,
    linkTo: '/events/stem-olympiad-season-1',
    linkLabel: 'See all award winners',
    isContain: true,
    matClass: 'bg-[#F2F4F7]',
  },
];

const ACADEMY_DIRECTORY = [
  {
    number: '01',
    title: 'Courses & Curriculum',
    description: 'View our complete syllabus, course durations, and tuition fees.',
    to: '/courses',
  },
  {
    number: '02',
    title: 'Our Teachers',
    description: 'Meet the instructors who mentor students step by step.',
    to: '/teachers',
  },
  {
    number: '03',
    title: 'STEM Olympiad',
    description: 'Event details, registration, ambassador and club partner forms.',
    to: '/olympiad',
  },
  {
    number: '04',
    title: 'Photo Gallery',
    description: 'Seminars, award recipients, certificates, and official posters.',
    to: '/gallery',
  },
] as const;

const PRINCIPLES = [
  {
    number: '01',
    title: 'Beginner-friendly teaching',
    detail:
      'Lessons begin from clear fundamentals so school students feel welcome with no prior technical background.',
  },
  {
    number: '02',
    title: 'Structured progression',
    detail:
      'Every programme follows a calm, organised syllabus where each concept builds steadily on the last.',
  },
  {
    number: '03',
    title: 'Practical, hands-on work',
    detail:
      'Students move beyond theory through guided exercises, real problem-solving, and practical builds.',
  },
  {
    number: '04',
    title: 'Dedicated mentorship',
    detail:
      'Instructors stay closely involved—answering questions, reviewing work, and encouraging steady curiosity.',
  },
  {
    number: '05',
    title: 'Seminars & competitions',
    detail:
      'Community outreach events and national STEM competitions help learners grow in confidence beyond class.',
  },
  {
    number: '06',
    title: 'Independent problem-solving',
    detail:
      'Guided challenges strengthen logical reasoning, patience, and clear analytical thinking.',
  },
] as const;

export function HomePage() {
  const { content } = useAcademy();
  const [activeSlide, setActiveSlide] = useState(0);
  const [autoPlaying, setAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const whatsappUrl = useMemo(
    () =>
      formatWhatsAppUrl(
        content.contact.whatsappNumber,
        'Hello Robo Kids Academy, I would like to learn more about your academy and programmes.'
      ),
    [content.contact.whatsappNumber]
  );

  useEffect(() => {
    if (!autoPlaying || isHovered || lightboxOpen) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [autoPlaying, isHovered, lightboxOpen]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setActiveSlide((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveSlide((prev) => (prev - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  const currentSlide = SHOWCASE_SLIDES[activeSlide];

  return (
    <div>
      {/* Logo-First Transitioning Institutional Hero */}
      <section className="relative bg-[#101C35] text-white border-b border-[#26354D]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 text-center">
          {/* Official Robo Kids Academy Logo — transitions in FIRST */}
          <div className="hero-logo-enter inline-flex items-center justify-center w-36 h-36 sm:w-44 sm:h-44 rounded-2xl bg-[#FAF9F6] p-1.5 shadow-[0_18px_46px_rgba(0,0,0,0.28)] ring-1 ring-[#C5A15B]/40">
            <img
              src={ACADEMY_ASSETS.academyLogo}
              alt="Robo Kids Academy"
              className="w-full h-full object-contain rounded-xl"
            />
          </div>

          <div
            aria-hidden="true"
            className="hero-rule-enter w-14 h-px bg-[#C5A15B] mx-auto mt-8 mb-7"
          />

          <h1
            className="hero-enter-1 font-display font-normal tracking-tight text-white leading-[1.16]"
            style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.65rem)' }}
          >
            Learn Technology.
            <span className="block text-[#C5A15B] mt-1.5 font-normal italic">
              Build Your Future.
            </span>
          </h1>

          <p className="hero-enter-2 mt-6 text-base sm:text-lg text-[#D9DEE7] leading-[1.72] max-w-2xl mx-auto font-normal">
            An educational academy helping school students and young learners across Bangladesh develop practical technical skills, clear problem-solving habits, and confidence through guided programmes, seminars, and STEM competitions.
          </p>

          <div className="hero-enter-3 mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/courses"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-[#101C35] bg-[#C5A15B] hover:bg-[#B38E47] rounded-md transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>Explore Courses</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/olympiad"
              className="inline-flex items-center justify-center px-7 py-3 text-sm font-semibold text-white border border-white/30 hover:border-[#C5A15B] hover:text-[#C5A15B] rounded-md transition-colors whitespace-nowrap"
            >
              STEM Olympiad
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#D9DEE7] hover:text-white underline decoration-[#C5A15B]/70 underline-offset-4 transition-colors whitespace-nowrap"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Smooth Transitioning Gallery Showcase right below the Logo Hero */}
      <section
        className="py-16 lg:py-22 bg-[#F6F7FA] border-b border-[#D9DEE7]"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-normal tracking-tight text-[#101C35]">
                Moments, Posters &amp; Competitions
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#4E5D75] max-w-xl leading-relaxed">
                Select any picture below to explore it closely or open the full preview.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setAutoPlaying((prev) => !prev)}
                aria-label={autoPlaying ? 'Pause automatic slideshow' : 'Play automatic slideshow'}
                className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-md border border-[#D9DEE7] bg-white text-xs font-medium text-[#101C35] hover:border-[#101C35] transition-colors whitespace-nowrap"
              >
                {autoPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Play</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveSlide(
                    (prev) => (prev - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length
                  )
                }
                aria-label="Previous picture"
                className="w-10 h-10 rounded-md border border-[#D9DEE7] bg-white flex items-center justify-center text-[#101C35] hover:border-[#101C35] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveSlide((prev) => (prev + 1) % SHOWCASE_SLIDES.length)}
                aria-label="Next picture"
                className="w-10 h-10 rounded-md border border-[#D9DEE7] bg-white flex items-center justify-center text-[#101C35] hover:border-[#101C35] transition-colors"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Main Active Transitioning Frame */}
          <div
            key={currentSlide.id}
            className="showcase-slide-enter bg-white border border-[#D9DEE7] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-[0_10px_30px_rgba(16,28,53,0.04)]"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Open full view of ${currentSlide.title}`}
              className={`group relative lg:col-span-7 flex items-center justify-center overflow-hidden ${currentSlide.matClass} ${
                currentSlide.isContain ? 'p-4 sm:p-6' : ''
              }`}
            >
              <SafeImage
                src={currentSlide.imageUrl}
                alt={currentSlide.title}
                aspectClass="aspect-[16/10]"
                containerBgClass={currentSlide.matClass}
                className={
                  currentSlide.isContain
                    ? 'w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]'
                    : 'w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]'
                }
                fallbackTitle={currentSlide.title}
                fallbackNote=""
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#101C35]/90 backdrop-blur-sm text-white text-xs font-medium opacity-92 group-hover:opacity-100 transition-opacity shadow-sm">
                <Maximize2 className="w-3.5 h-3.5 text-[#C5A15B]" aria-hidden="true" />
                <span>Enlarge</span>
              </span>
            </button>

            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#D9DEE7]">
              <div>
                <p className="text-sm font-medium text-[#7F5F21] mb-3 tabular-nums">
                  {currentSlide.label} · {activeSlide + 1} / {SHOWCASE_SLIDES.length}
                </p>
                <h3 className="text-xl sm:text-2xl font-normal text-[#101C35] leading-snug">
                  {currentSlide.title}
                </h3>
                <p className="mt-4 text-[15px] sm:text-base text-[#26354D] leading-[1.72]">
                  {currentSlide.description}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#D9DEE7] flex flex-wrap items-center justify-between gap-4">
                <Link
                  to={currentSlide.linkTo}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#101C35] hover:text-[#7F5F21] underline decoration-[#C5A15B] underline-offset-4 transition-colors whitespace-nowrap"
                >
                  <span>{currentSlide.linkLabel}</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A15B]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Clickable Thumbnail Strip Directly Beneath */}
          <div
            className="mt-5 grid grid-cols-3 sm:grid-cols-6 gap-3"
            role="tablist"
            aria-label="Choose a featured picture"
          >
            {SHOWCASE_SLIDES.map((slide, idx) => {
              const isActive = idx === activeSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View ${slide.title}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`group rounded-lg overflow-hidden border transition-all duration-200 ${
                    isActive
                      ? 'border-[#101C35] ring-2 ring-[#C5A15B]/70 shadow-sm'
                      : 'border-[#D9DEE7] opacity-75 hover:opacity-100 hover:border-[#26354D]'
                  }`}
                >
                  <div className={`aspect-[4/3] w-full flex items-center justify-center p-1 ${slide.matClass}`}>
                    <img
                      src={slide.imageUrl}
                      alt=""
                      className={`w-full h-full rounded-sm ${
                        slide.isContain ? 'object-contain' : 'object-cover object-center'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean Academy Directory Bar (No course cards or subjects dumped on homepage) */}
      <section className="bg-white border-b border-[#D9DEE7]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D9DEE7]">
            {ACADEMY_DIRECTORY.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex flex-col justify-between transition-colors hover:bg-[#F6F7FA]/70"
              >
                <div>
                  <span className="text-xs font-medium text-[#7F5F21] tabular-nums">
                    {item.number}
                  </span>
                  <h2 className="mt-2 font-display text-lg font-normal text-[#101C35] group-hover:text-[#7F5F21] transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#4E5D75] leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#101C35] group-hover:text-[#7F5F21] transition-colors">
                  <span>Open</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C5A15B] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About & Leadership */}
      <section className="py-18 lg:py-24 bg-white border-b border-[#D9DEE7]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-7">
                <div className="w-10 h-px bg-[#C5A15B] mb-5" aria-hidden="true" />
                <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-normal tracking-tight text-[#101C35] leading-[1.24]">
                  An academy built around patience, clarity, and practical learning
                </h2>
                <div className="mt-6 space-y-4 text-base sm:text-[17px] text-[#26354D] leading-[1.78] max-w-2xl">
                  <p>
                    Robo Kids Academy is a technology education institution dedicated to making engineering and programming approachable for school students, beginners, and curious young minds across Bangladesh.
                  </p>
                  <p>
                    We believe meaningful learning happens step by step—through structured courses, attentive teacher guidance, and collaborative seminars and competitions organised with partner organisations nationwide.
                  </p>
                </div>
                <div className="mt-8">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#101C35] hover:text-[#7F5F21] underline decoration-[#C5A15B] underline-offset-4 transition-colors"
                  >
                    <span>Read more about our mission</span>
                    <ArrowRight className="w-4 h-4 text-[#C5A15B]" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <h3 className="font-sans text-sm font-semibold text-[#26354D] pb-3 border-b border-[#D9DEE7]">
                  Academy Leadership
                </h3>
                <div className="divide-y divide-[#D9DEE7]">
                  {content.founders.map((founder, idx) => (
                    <div key={founder.id} className="py-5 flex items-center gap-4">
                      <ProfileAvatar
                        name={founder.name}
                        photoUrl={founder.photoUrl}
                        tone={idx % 2 === 0 ? 'navy' : 'cobalt'}
                        size="md"
                        objectPositionClass={getProfileObjectPosition(founder.id || founder.name)}
                      />
                      <div className="min-w-0">
                        <p className="font-display text-lg text-[#101C35]">
                          {founder.name}
                        </p>
                        <p className="mt-0.5 text-sm text-[#4E5D75]">
                          {founder.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-sm text-[#4E5D75] leading-relaxed">
                  For institutional partnerships, school seminars, or course guidance, reach out directly through our contact page or WhatsApp.
                </p>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Seminars & STEM Olympiad */}
      <section className="py-18 lg:py-24 bg-[#F6F7FA] border-b border-[#D9DEE7]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <div className="w-10 h-px bg-[#C5A15B] mb-5" aria-hidden="true" />
                <h2 className="text-2xl sm:text-3xl font-normal tracking-tight text-[#101C35]">
                  Seminars &amp; STEM Olympiad
                </h2>
                <p className="mt-2.5 text-base text-[#4E5D75] max-w-2xl leading-relaxed">
                  Educational seminars and community STEM outreach alongside Season 1 and Season 2 of the STEM Olympiad.
                </p>
              </div>
              <Link
                to="/events"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C35] hover:text-[#7F5F21] underline decoration-[#C5A15B] underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
              >
                <span>All events &amp; seminars</span>
                <ArrowRight className="w-4 h-4 text-[#C5A15B]" aria-hidden="true" />
              </Link>
            </div>
          </RevealOnScroll>

          <div className="space-y-7">
            {/* Seminar Feature Row */}
            {content.events.slice(0, 1).map((ev) => (
              <RevealOnScroll key={ev.id}>
                <article className="group rounded-xl overflow-hidden border border-[#D9DEE7] bg-white grid grid-cols-1 lg:grid-cols-12 card-lift hover:border-[#C5A15B]">
                  {ev.imageUrl.trim() && (
                    <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#D9DEE7] overflow-hidden">
                      <SafeImage
                        src={ev.imageUrl}
                        alt={ev.imageStatusNote || ev.title}
                        aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        fallbackTitle={ev.title}
                        fallbackNote=""
                      />
                    </div>
                  )}
                  <div className={ev.imageUrl.trim() ? 'lg:col-span-7 flex flex-col justify-between' : 'lg:col-span-12 flex flex-col justify-between'}>
                    <div className="p-7 lg:p-9 pb-0 lg:pb-0">
                      <p className="text-sm font-medium text-[#7F5F21] mb-2.5">
                        {ev.dateLabel} · {ev.location}
                      </p>
                      <h3 className="text-xl sm:text-2xl font-normal leading-snug text-[#101C35]">
                        {ev.title}
                      </h3>
                      <p className="mt-3.5 text-[15.5px] text-[#26354D] leading-[1.72] max-w-2xl">
                        {ev.summary}
                      </p>
                      {ev.collaborators.length > 0 && (
                        <p className="mt-4 text-sm text-[#4E5D75]">
                          Organisers: {ev.collaborators.join(', ')}
                        </p>
                      )}
                    </div>
                    <div className="m-7 lg:mx-9 mt-6 pt-4 border-t border-[#D9DEE7]">
                      <Link
                        to={`/events/${ev.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C35] hover:text-[#7F5F21] transition-colors"
                      >
                        <span>View event details</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#C5A15B]" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            ))}

            {/* Balanced Season 1 & Season 2 Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
              {content.events.slice(1, 3).map((ev, idx) => {
                const isSeason2 = ev.slug === 'stem-olympiad-season-2';
                return (
                  <RevealOnScroll key={ev.id} delayMs={idx * 90}>
                    <article
                      className={`h-full rounded-xl overflow-hidden border card-lift flex flex-col justify-between ${
                        isSeason2
                          ? 'bg-[#101C35] text-white border-[#26354D] hover:border-[#C5A15B]'
                          : 'bg-white text-[#101C35] border-[#D9DEE7] hover:border-[#C5A15B]'
                      }`}
                    >
                      <div>
                        {ev.imageUrl.trim() && (
                          <div
                            className={`border-b flex items-center justify-center ${
                              isSeason2
                                ? 'bg-[#0C1D42] border-[#26354D] p-4'
                                : 'bg-[#F4F6FA] border-[#D9DEE7] p-3'
                            }`}
                          >
                            <SafeImage
                              src={ev.imageUrl}
                              alt={ev.imageStatusNote || ev.title}
                              aspectClass="aspect-[16/10]"
                              containerBgClass={isSeason2 ? 'bg-[#0C1D42]' : 'bg-[#F4F6FA]'}
                              className="w-full h-full object-contain"
                              fallbackTitle={ev.title}
                              fallbackNote=""
                            />
                          </div>
                        )}
                        <div className="p-7 pb-0">
                          <p
                            className={`text-sm font-medium mb-2.5 ${
                              isSeason2 ? 'text-[#C5A15B]' : 'text-[#7F5F21]'
                            }`}
                          >
                            {ev.dateLabel}
                          </p>
                          <h3 className="text-xl sm:text-2xl font-normal leading-snug">
                            {ev.title}
                          </h3>
                          <p
                            className={`mt-3 text-[15px] leading-[1.7] ${
                              isSeason2 ? 'text-[#D9DEE7]' : 'text-[#26354D]'
                            }`}
                          >
                            {ev.summary}
                          </p>
                          {ev.collaborators.length > 0 && (
                            <p
                              className={`mt-4 text-xs ${
                                isSeason2 ? 'text-[#D9DEE7]/75' : 'text-[#4E5D75]'
                              }`}
                            >
                              Organisers: {ev.collaborators.join(', ')}
                            </p>
                          )}
                        </div>
                      </div>
                      <div
                        className={`m-7 mt-6 pt-4 border-t flex flex-wrap items-center gap-4 ${
                          isSeason2 ? 'border-[#26354D]' : 'border-[#D9DEE7]'
                        }`}
                      >
                        <Link
                          to={`/events/${ev.slug}`}
                          className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                            isSeason2
                              ? 'text-white hover:text-[#C5A15B]'
                              : 'text-[#101C35] hover:text-[#7F5F21]'
                          }`}
                        >
                          <span>{isSeason2 ? 'View Season 2 details' : 'View winners & details'}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#C5A15B]" aria-hidden="true" />
                        </Link>
                        {isSeason2 && (
                          <a
                            href={content.olympiad.registrationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#101C35] bg-[#C5A15B] hover:bg-[#B38E47] rounded-md transition-colors"
                          >
                            <span>Register</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </article>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Robo Kids Academy */}
      <section className="py-18 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="max-w-2xl mb-12">
              <div className="w-10 h-px bg-[#C5A15B] mb-5" aria-hidden="true" />
              <h2 className="text-2xl sm:text-3xl font-normal tracking-tight text-[#101C35]">
                Why students and parents choose us
              </h2>
              <p className="mt-3 text-base text-[#4E5D75] leading-relaxed">
                Thoughtful teaching, steady progress, and a welcoming environment built for lasting understanding.
              </p>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 border-t border-[#D9DEE7] pt-10">
            {PRINCIPLES.map((item, idx) => (
              <RevealOnScroll key={item.number} delayMs={Math.min(idx * 55, 280)}>
                <div className="space-y-2.5">
                  <p className="text-xs tabular-nums font-medium text-[#7F5F21]">
                    {item.number}
                  </p>
                  <h3 className="text-lg font-normal text-[#101C35]">
                    {item.title}
                  </h3>
                  <p className="text-[15px] text-[#26354D] leading-[1.7]">
                    {item.detail}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Call to Action */}
      <section className="py-18 lg:py-22 bg-[#26354D] text-white border-t border-[#D9DEE7]/10">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <RevealOnScroll>
            <div className="w-10 h-px bg-[#C5A15B] mx-auto mb-6" aria-hidden="true" />
            <h2 className="text-2xl sm:text-3xl font-normal tracking-tight text-white">
              Ready to learn with Robo Kids Academy?
            </h2>
            <p className="mt-4 text-base text-[#D9DEE7] leading-relaxed max-w-xl mx-auto">
              Review our full course catalogue or contact us directly with questions about schedules, enrolment, or school partnerships.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                to="/courses"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#101C35] bg-[#C5A15B] hover:bg-[#B38E47] rounded-md transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>View Courses</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white border border-white/35 hover:border-white hover:bg-[#101C35]/40 rounded-md transition-colors whitespace-nowrap"
              >
                Send an Enquiry
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white hover:text-[#C5A15B] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#C5A15B]" aria-hidden="true" />
                <span className="tabular-nums">WhatsApp {content.contact.whatsappDisplay}</span>
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Functional Lightbox Preview Modal for Homepage Showcase */}
      {lightboxOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={currentSlide.title}
            className="fixed inset-0 z-50 bg-[#101C35]/92 flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="lightbox-enter max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl border border-[#C5A15B]/40"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#101C35] text-white border-b border-[#26354D]">
                <div className="min-w-0">
                  <p className="text-xs text-[#C5A15B] tabular-nums">
                    {currentSlide.label} · {activeSlide + 1} of {SHOWCASE_SLIDES.length}
                  </p>
                  <h2 className="font-sans text-sm sm:text-base font-semibold text-white truncate">
                    {currentSlide.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close preview"
                  className="w-10 h-10 rounded-md border border-[#26354D] flex items-center justify-center text-[#D9DEE7] hover:text-white hover:bg-[#26354D] shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="bg-[#101C35]">
                <SafeImage
                  src={currentSlide.imageUrl}
                  alt={currentSlide.title}
                  aspectClass="aspect-[16/10] max-h-[68vh]"
                  containerBgClass="bg-[#101C35]"
                  className="w-full h-full object-contain"
                  fallbackTitle={currentSlide.title}
                  fallbackNote=""
                />
              </div>

              <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#D9DEE7]">
                <p className="text-sm text-[#26354D] leading-relaxed max-w-2xl">
                  {currentSlide.description}
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlide(
                        (prev) => (prev - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length
                      )
                    }
                    aria-label="Previous picture"
                    className="w-10 h-10 rounded-md border border-[#D9DEE7] flex items-center justify-center text-[#101C35] hover:bg-[#F6F7FA]"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSlide((prev) => (prev + 1) % SHOWCASE_SLIDES.length)}
                    aria-label="Next picture"
                    className="w-10 h-10 rounded-md border border-[#D9DEE7] flex items-center justify-center text-[#101C35] hover:bg-[#F6F7FA]"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
