import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { ProfileAvatar } from '../components/ProfileAvatar';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { getProfileObjectPosition } from '../data/defaultContent';

export function AboutPage() {
  const { content } = useAcademy();

  return (
    <div>
      <section className="bg-[#101C35] text-white border-b border-[#26354D] py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <p className="hero-enter text-sm font-medium text-[#C5A15B] mb-3">
            About Robo Kids Academy
          </p>
          <h1
            className="hero-enter-1 font-display font-normal tracking-tight text-white max-w-3xl leading-[1.16]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
          >
            Practical technology education built for curious young learners
          </h1>
          <div className="hero-enter-2 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 text-base sm:text-lg text-[#D9DEE7] leading-relaxed">
            <p className="lg:col-span-6">
              Robo Kids Academy is a technology education initiative focused on making robotics, electronics, programming and emerging technologies accessible to students.
            </p>
            <p className="lg:col-span-6">
              Its educational approach combines structured learning, practical understanding, teacher guidance and opportunities to participate in technology-related activities including seminars, workshops, and STEM competitions.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 lg:py-22 bg-[#F6F7FA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <RevealOnScroll>
              <article className="h-full bg-white border border-[#D9DEE7] rounded-lg p-8 card-lift hover:border-[#C5A15B]">
                <p className="text-xs tabular-nums tracking-[0.14em] text-[#846326] font-semibold mb-3">01</p>
                <div className="w-8 h-[2px] bg-[#C5A15B] mb-4" aria-hidden="true" />
                <h2 className="text-2xl font-semibold text-[#101C35]">Vision</h2>
                <p className="mt-3 text-base text-[#26354D] leading-relaxed">
                  To help create a generation of knowledgeable, creative and capable young people who can contribute to technological development.
                </p>
              </article>
            </RevealOnScroll>

            <RevealOnScroll delayMs={90}>
              <article className="h-full bg-white border border-[#D9DEE7] rounded-lg p-8 card-lift hover:border-[#C5A15B]">
                <p className="text-xs tabular-nums tracking-[0.14em] text-[#846326] font-semibold mb-3">02</p>
                <div className="w-8 h-[2px] bg-[#C5A15B] mb-4" aria-hidden="true" />
                <h2 className="text-2xl font-semibold text-[#101C35]">Mission</h2>
                <p className="mt-3 text-base text-[#26354D] leading-relaxed">
                  To provide accessible, structured and practical technology education and encourage students to explore innovation, engineering and programming.
                </p>
              </article>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="py-16 lg:py-20 bg-white border-t border-[#D9DEE7]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="w-10 h-[2px] bg-[#C5A15B] mb-3" aria-hidden="true" />
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#101C35]">
              Founders &amp; Leadership
            </h2>
            <p className="mt-2 text-base text-[#26354D]">
              Space is reserved on each profile for verified biographies and photographs to be added by the leadership team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {content.founders.map((founder, idx) => (
              <article
                key={founder.id}
                className="bg-[#F6F7FA] border border-[#D9DEE7] rounded-lg p-8 flex flex-col sm:flex-row gap-6 items-start"
              >
                <ProfileAvatar
                  name={founder.name}
                  photoUrl={founder.photoUrl}
                  tone={idx % 2 === 0 ? 'navy' : 'cobalt'}
                  objectPositionClass={getProfileObjectPosition(founder.id || founder.name)}
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-normal text-[#101C35]">{founder.name}</h3>
                  <p className="mt-1 text-sm font-medium text-[#7F5F21]">{founder.role}</p>
                  {founder.bio ? (
                    <p className="mt-4 text-sm text-[#26354D] leading-relaxed whitespace-pre-line">
                      {founder.bio}
                    </p>
                  ) : (
                    <p className="mt-4 text-sm text-[#4E5D75] leading-relaxed">
                      Co-founder leading technology education, workshops, and student initiatives at Robo Kids Academy.
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-[#D9DEE7] flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#26354D]">
              Interested in collaborating with Robo Kids Academy for a school seminar or student programme?
            </p>
            <Link
              to="/contact?type=partnership"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#101C35] hover:bg-[#26354D] rounded-md transition-colors whitespace-nowrap"
            >
              <span>Partnership Enquiry</span>
              <ArrowRight className="w-4 h-4 text-[#C5A15B]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
