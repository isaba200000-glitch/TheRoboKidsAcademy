import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { SafeImage } from '../components/SafeImage';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { formatCourseFee } from '../utils/validation';

type CourseFilter = 'all' | 'hardware' | 'programming';

export function CoursesPage() {
  const { content } = useAcademy();
  const [filter, setFilter] = useState<CourseFilter>('all');

  const filteredCourses = useMemo(() => {
    if (filter === 'all') return content.courses;
    if (filter === 'hardware') {
      return content.courses.filter(
        (c) => c.slug.includes('robot') || c.slug.includes('electr')
      );
    }
    return content.courses.filter(
      (c) => c.slug.includes('python') || c.slug.includes('cpp') || c.name.toLowerCase().includes('c++')
    );
  }, [content.courses, filter]);

  return (
    <div>
      <section className="bg-[#101C35] text-white border-b border-[#26354D] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="hero-enter text-sm font-medium text-[#C5A15B] mb-3">
              Course Catalogue
            </p>
            <h1
              className="hero-enter-1 font-display font-normal tracking-tight text-white leading-[1.16]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              Structured Technology Courses
            </h1>
            <p className="hero-enter-2 mt-3.5 text-base sm:text-lg text-[#D9DEE7] leading-relaxed">
              Explore our four core tracks in robotics, programming, and electronics. Open any course to view the full curriculum, duration, fee details, instructor, and enquiry options.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#26354D]/60 rounded-md border border-[#D9DEE7]/20 self-start"
            role="group"
            aria-label="Filter courses by area"
          >
            {(
              [
                { id: 'all', label: 'All Courses' },
                { id: 'hardware', label: 'Robotics & Electronics' },
                { id: 'programming', label: 'Programming' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-[#C5A15B] text-[#101C35] font-semibold'
                    : 'text-[#D9DEE7] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F6F7FA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredCourses.map((course, idx) => (
              <RevealOnScroll key={course.id} delayMs={idx * 70}>
                <article className="group h-full bg-white border border-[#D9DEE7] rounded-lg overflow-hidden flex flex-col card-lift hover:border-[#C5A15B]">
                  <SafeImage
                    src={course.imageUrl}
                    alt={course.imageCaption || `${course.name} learning setup`}
                    aspectClass="aspect-[16/9]"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    fallbackTitle={course.name}
                    fallbackNote="Course photograph can be updated from Admin CMS."
                  />
                  <div className="p-7 flex flex-col flex-1 border-t border-[#D9DEE7]">
                    <div className="flex flex-wrap items-center gap-2 text-xs tabular-nums text-[#4E5D75] mb-3">
                      <span>{course.duration}</span>
                      <span aria-hidden="true" className="text-[#C5A15B]">·</span>
                      <span className="text-[#101C35] font-semibold">
                        {formatCourseFee(course.feeAmount, course.feeBasis)}
                      </span>
                      <span aria-hidden="true" className="text-[#C5A15B]">·</span>
                      <span>{course.topics.length} syllabus topics</span>
                    </div>

                    <h2 className="text-2xl font-semibold text-[#101C35]">{course.name}</h2>
                    <p className="mt-3 text-sm sm:text-[15px] text-[#26354D] leading-relaxed flex-1">
                      {course.description}
                    </p>

                    <dl className="mt-6 pt-5 border-t border-[#D9DEE7] grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <dt className="text-xs text-[#4E5D75]">Instructor</dt>
                        <dd className="mt-0.5 font-semibold text-[#101C35]">{course.teacherName}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#4E5D75]">Fee</dt>
                        <dd className="mt-0.5 tabular-nums font-semibold text-[#101C35]">
                          {formatCourseFee(course.feeAmount, course.feeBasis)}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        to={`/courses/${course.slug}`}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#101C35] hover:bg-[#26354D] rounded-md transition-colors whitespace-nowrap"
                      >
                        <span>View Syllabus &amp; Details</span>
                        <ArrowRight className="w-4 h-4 text-[#C5A15B]" aria-hidden="true" />
                      </Link>
                      <Link
                        to={`/contact?type=course&course=${encodeURIComponent(course.name)}`}
                        className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-[#101C35] bg-white border border-[#D9DEE7] hover:border-[#101C35]/40 hover:bg-[#F6F7FA] rounded-md transition-colors whitespace-nowrap"
                      >
                        Enquire Now
                      </Link>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>

          <p className="mt-10 text-xs text-[#4E5D75] max-w-3xl leading-relaxed">
            Course fees shown above reflect the exact figures provided by Robo Kids Academy. C++ Programming is billed monthly; fee basis for Robotics, Python Programming, and Electronics can be confirmed directly upon enquiry or configured by the administrator in the CMS.
          </p>
        </div>
      </section>
    </div>
  );
}
