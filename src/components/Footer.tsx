import { Link } from 'react-router-dom';
import { ExternalLink, MessageCircle } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { ACADEMY_ASSETS } from '../data/defaultContent';
import { formatWhatsAppUrl } from '../utils/validation';

export function Footer() {
  const { content } = useAcademy();
  const waUrl = formatWhatsAppUrl(
    content.contact.whatsappNumber,
    'Hello Robo Kids Academy, I would like to enquire about your courses or the STEM Olympiad.'
  );

  return (
    <footer className="bg-[#101C35] text-[#D9DEE7] border-t border-[#26354D]">
      <div className="h-[2px] w-full bg-[#C5A15B]/60" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <Link
              to="/"
              className="inline-flex items-center gap-3 group"
              aria-label="Robo Kids Academy — Home"
            >
              <span className="w-11 h-11 rounded-md bg-[#FAF9F6] p-0.5 overflow-hidden shrink-0 ring-1 ring-white/20">
                <img
                  src={ACADEMY_ASSETS.academyLogo}
                  alt="Robo Kids Academy official logo"
                  className="w-full h-full object-contain"
                />
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-white group-hover:text-[#C5A15B] transition-colors">
                Robo Kids Academy
              </span>
            </Link>
            <div className="mt-4 w-10 h-px bg-[#C5A15B]" aria-hidden="true" />
            <p className="mt-4 text-sm text-[#D9DEE7]/85 leading-relaxed max-w-xs">
              Learn Technology. Build Your Future. Practical education in engineering, programming, workshops, and STEM competitions.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#C5A15B] transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0 text-[#C5A15B]" aria-hidden="true" />
              <span className="tabular-nums">{content.contact.whatsappDisplay}</span>
            </a>
          </div>

          <div>
            <h2 className="font-sans text-sm font-semibold text-[#C5A15B] mb-4">
              Academy
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/teachers" className="hover:text-white transition-colors">Our Teachers</Link></li>
              <li><Link to="/events" className="hover:text-white transition-colors">Events &amp; Seminars</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-sm font-semibold text-[#C5A15B] mb-4">
              Courses
            </h2>
            <ul className="space-y-2.5 text-sm">
              {content.courses.map((course) => (
                <li key={course.id}>
                  <Link
                    to={`/courses/${course.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {course.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-sm font-semibold text-[#C5A15B] mb-4">
              STEM Olympiad &amp; Contact
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/olympiad" className="hover:text-white transition-colors">
                  STEM Olympiad
                </Link>
              </li>
              <li>
                <a
                  href={content.olympiad.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>Registration Form</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#C5A15B]" aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Enquiries
                </Link>
              </li>
              {content.contact.email && (
                <li className="text-[#D9DEE7]/80 break-all">{content.contact.email}</li>
              )}
              {content.contact.officeAddress && (
                <li className="text-[#D9DEE7]/80">{content.contact.officeAddress}</li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#26354D] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#D9DEE7]/75">
          <p>© {new Date().getFullYear()} Robo Kids Academy. All rights reserved.</p>
          <Link to="/admin" className="hover:text-[#C5A15B] transition-colors">
            Administrator Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
