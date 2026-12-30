import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { ProfileAvatar } from '../components/ProfileAvatar';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { getProfileObjectPosition } from '../data/defaultContent';

export function TeachersPage() {
  const { content } = useAcademy();

  return (
    <div>
      <section className="bg-[#101C35] text-white border-b border-[#26354D] py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <p className="hero-enter text-sm font-medium text-[#C5A15B] mb-3">
            Our Teachers
          </p>
          <h1
            className="hero-enter-1 font-display font-normal tracking-tight text-white max-w-2xl leading-[1.16]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
          >
            Dedicated instructors across hardware and programming
          </h1>
          <p className="hero-enter-2 mt-4 text-base sm:text-lg text-[#D9DEE7] leading-relaxed max-w-2xl">
            Our courses are guided by teachers focused on clear foundations, practical exercises, and student-friendly explanations. Additional verified profiles and photographs can be updated by the academy administrator.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F6F7FA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {content.teachers.map((teacher, idx) => {
              const taughtCourses = content.courses.filter(
                (c) => c.teacherSlug === teacher.slug || c.teacherName === teacher.name
              );

              return (
                <RevealOnScroll key={teacher.id} delayMs={idx * 90}>
                  <article className="h-full bg-white border border-[#D9DEE7] rounded-lg p-8 flex flex-col justify-between card-lift hover:border-[#C5A15B]">
                  <div>
                    <div className="flex flex-col sm:flex-row gap-6 items-start">
                      <ProfileAvatar
                        name={teacher.name}
                        photoUrl={teacher.photoUrl}
                        tone={idx % 2 === 0 ? 'navy' : 'cobalt'}
                        objectPositionClass={getProfileObjectPosition(teacher.id || teacher.name)}
                      />
                      <div>
                        <h2 className="text-2xl font-normal text-[#101C35]">{teacher.name}</h2>
                        <p className="mt-1.5 text-sm font-medium text-[#7F5F21]">
                          Teaching areas: {teacher.teachingAreas.join(' · ')}
                        </p>
                        <p className="mt-4 text-sm sm:text-base text-[#26354D] leading-relaxed">
                          {teacher.summary}
                        </p>
                      </div>
                    </div>

                    {teacher.bio ? (
                      <div className="mt-6 pt-5 border-t border-[#D9DEE7] text-sm text-[#26354D] leading-relaxed whitespace-pre-line">
                        {teacher.bio}
                      </div>
                    ) : (
                      <div className="mt-6 pt-5 border-t border-[#D9DEE7] text-xs text-[#4E5D75]">
                        Additional verified credentials can be added through the Admin CMS.
                      </div>
                    )}
                  </div>

                  {taughtCourses.length > 0 && (
                    <div className="mt-6 pt-5 border-t border-[#D9DEE7]">
                      <p className="text-xs font-medium text-[#4E5D75] mb-3">Courses Taught</p>
                      <div className="flex flex-wrap gap-3">
                        {taughtCourses.map((course) => (
                          <Link
                            key={course.id}
                            to={`/courses/${course.slug}`}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C35] bg-[#F6F7FA] border border-[#D9DEE7] hover:border-[#C5A15B] hover:bg-white px-3.5 py-2 rounded-md transition-colors"
                          >
                            <span>{course.name}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#C5A15B]" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
