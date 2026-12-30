import { ExternalLink, Award, Users, School, Trophy, Check } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { OLYMPIAD_CATEGORIES, OLYMPIAD_PRIZES } from '../data/defaultContent';

export function OlympiadPage() {
  const { content } = useAcademy();
  const { olympiad } = content;

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#101C35] text-white border-b border-[#26354D] py-18 lg:py-26">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <p className="hero-enter text-sm font-medium text-[#C5A15B] mb-3">
            Jointly organised by Robo Kids Academy &amp; Sylhet Robotics Club
          </p>
          <h1
            className="hero-enter-1 font-display font-normal tracking-tight text-white max-w-3xl leading-[1.12]"
            style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)' }}
          >
            {olympiad.eventName}
          </h1>
          <p className="hero-enter-2 mt-5 text-base sm:text-lg text-[#D9DEE7] leading-relaxed max-w-2xl">
            {olympiad.intro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={olympiad.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#101C35] bg-[#C5A15B] hover:bg-[#B58F48] rounded-md transition-colors whitespace-nowrap"
            >
              <span>Register for STEM Olympiad</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={olympiad.ambassadorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-white bg-[#26354D]/40 border border-[#D9DEE7]/40 hover:border-white hover:bg-[#26354D] rounded-md transition-colors whitespace-nowrap"
            >
              <span>Apply as Campus Ambassador</span>
              <ExternalLink className="w-4 h-4 text-[#C5A15B]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Organisers & Overview */}
      <section className="py-14 lg:py-20 bg-white border-b border-[#D9DEE7]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <div className="w-10 h-[2px] bg-[#C5A15B] mb-3" aria-hidden="true" />
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#101C35]">
                Competition Categories
              </h2>
              <p className="mt-2 text-base text-[#26354D] leading-relaxed">
                Students register within their academic class bracket to compete alongside peers in age-appropriate challenges.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {OLYMPIAD_CATEGORIES.map((cat) => (
                <article
                  key={cat.name}
                  className="bg-[#F6F7FA] border border-[#D9DEE7] rounded-lg p-6 card-lift hover:border-[#C5A15B]"
                >
                  <p className="text-xs tabular-nums text-[#7F5F21] font-medium mb-2">
                    {cat.classes}
                  </p>
                  <h3 className="text-lg font-normal text-[#101C35]">{cat.name}</h3>
                  <p className="mt-2 text-sm text-[#26354D] leading-relaxed">{cat.focus}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-14 pt-12 border-t border-[#D9DEE7] grid grid-cols-1 lg:grid-cols-2 gap-8">
            <article className="bg-[#F6F7FA] border border-[#D9DEE7] rounded-lg p-7 card-lift hover:border-[#C5A15B]">
              <p className="text-xs tabular-nums tracking-[0.14em] text-[#846326] font-semibold mb-2">01</p>
              <h3 className="text-2xl font-semibold text-[#101C35]">STEM Quiz</h3>
              <p className="mt-2 text-sm sm:text-base text-[#26354D] leading-relaxed">
                Individual competition testing conceptual understanding across science, technology, engineering, and mathematics.
              </p>
              <p className="mt-5 pt-4 border-t border-[#D9DEE7] text-sm tabular-nums text-[#101C35]">
                Individual registration: <strong>{olympiad.individualFee}</strong>
              </p>
            </article>

            <article className="bg-[#F6F7FA] border border-[#D9DEE7] rounded-lg p-7 card-lift hover:border-[#C5A15B]">
              <p className="text-xs tabular-nums tracking-[0.14em] text-[#846326] font-semibold mb-2">02</p>
              <h3 className="text-2xl font-semibold text-[#101C35]">Project Showcasing</h3>
              <p className="mt-2 text-sm sm:text-base text-[#26354D] leading-relaxed">
                Present original science, engineering, electronics, robotics, or software ideas as an individual or small team.
              </p>
              <p className="mt-5 pt-4 border-t border-[#D9DEE7] text-sm tabular-nums text-[#101C35]">
                Project Showcasing: <strong>{olympiad.teamFee}</strong>
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Prizes & Recognition */}
      <section className="py-14 lg:py-20 bg-[#F6F7FA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="w-10 h-[2px] bg-[#C5A15B] mb-3" aria-hidden="true" />
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#101C35]">
              Prizes &amp; Recognition
            </h2>
            <p className="mt-2 text-base text-[#26354D]">
              Confirmed awards and recognition announced by Robo Kids Academy and Sylhet Robotics Club.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="bg-[#101C35] text-white border border-[#C5A15B]/60 rounded-lg p-7">
              <div className="w-10 h-10 rounded-md bg-[#C5A15B] flex items-center justify-center text-[#101C35] mb-4">
                <Trophy className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Champions</h3>
              <ul className="space-y-2.5 text-sm text-[#D9DEE7]">
                {OLYMPIAD_PRIZES.champions.map((prize) => (
                  <li key={prize} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#C5A15B] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{prize}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="bg-white border border-[#D9DEE7] rounded-lg p-7">
              <div className="w-10 h-10 rounded-md bg-[#101C35] flex items-center justify-center text-[#C5A15B] mb-4">
                <Award className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-[#101C35] mb-4">Second &amp; Third Place</h3>
              <ul className="space-y-2.5 text-sm text-[#26354D]">
                {OLYMPIAD_PRIZES.runnersUp.map((prize) => (
                  <li key={prize} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#C5A15B] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{prize}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="bg-white border border-[#D9DEE7] rounded-lg p-7">
              <div className="w-10 h-10 rounded-md bg-[#26354D] flex items-center justify-center text-white mb-4">
                <Users className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-[#101C35] mb-4">Additional Recognition</h3>
              <ul className="space-y-2.5 text-sm text-[#26354D]">
                {OLYMPIAD_PRIZES.additional.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#26354D] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Registration, Campus Ambassador, Club Partner */}
      <section className="py-14 lg:py-20 bg-white border-t border-[#D9DEE7]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <article className="bg-[#F6F7FA] border border-[#D9DEE7] rounded-lg p-8 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-md bg-[#101C35] flex items-center justify-center text-[#C5A15B] mb-4">
                  <Users className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold text-[#101C35]">Campus Ambassador</h2>
                <p className="mt-3 text-sm sm:text-base text-[#26354D] leading-relaxed">
                  Students can apply to represent and promote the STEM Olympiad in their schools, colleges, and educational institutions, helping peers discover the competition and register accurately.
                </p>
              </div>
              <div className="mt-7">
                <a
                  href={olympiad.ambassadorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#101C35] hover:bg-[#26354D] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Apply as Campus Ambassador</span>
                  <ExternalLink className="w-4 h-4 text-[#C5A15B]" aria-hidden="true" />
                </a>
              </div>
            </article>

            <article className="bg-[#F6F7FA] border border-[#D9DEE7] rounded-lg p-8 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-md bg-[#26354D] flex items-center justify-center text-[#C5A15B] mb-4">
                  <School className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold text-[#101C35]">Club Partner Registration</h2>
                <p className="mt-3 text-sm sm:text-base text-[#26354D] leading-relaxed">
                  Schools, educational institutions, and student science or robotics clubs interested in collaborating as official club partners for the STEM Olympiad can submit their details via the partner registration form.
                </p>
              </div>
              <div className="mt-7">
                <a
                  href={olympiad.clubPartnerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#101C35] hover:bg-[#26354D] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Become a Club Partner</span>
                  <ExternalLink className="w-4 h-4 text-[#C5A15B]" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
