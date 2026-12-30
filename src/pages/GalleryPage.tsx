import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { SafeImage } from '../components/SafeImage';
import type { GalleryCategory, GalleryItem } from '../types/academy';

const FILTER_OPTIONS: readonly ('All' | GalleryCategory)[] = [
  'All',
  'Seminars',
  'STEM Events',
  'Posters',
  'Robotics',
  'Programming',
  'Electronics',
];

function getItemPresentation(item: GalleryItem): { isContain: boolean; matClass: string } {
  if (item.id === 'stem-olympiad-season-2-poster') {
    return { isContain: true, matClass: 'bg-[#0C1D42]' };
  }
  if (item.id === 'rka-quiz-competition-poster') {
    return { isContain: true, matClass: 'bg-[#F7F9FC]' };
  }
  if (item.id === 'stem-quiz-2026-banner-gallery') {
    return { isContain: true, matClass: 'bg-[#F4F6FA]' };
  }
  if (
    item.id === 'stem-olympiad-season-1-award' ||
    item.id === 'season-1-rahabi-hasan-amit' ||
    item.id === 'season-1-certificate-medal'
  ) {
    return { isContain: true, matClass: 'bg-[#F2EFE8]' };
  }
  return { isContain: false, matClass: 'bg-[#101C35]/5' };
}

export function GalleryPage() {
  const { content } = useAcademy();
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') return content.gallery;
    return content.gallery.filter((item) => item.category === selectedCategory);
  }, [content.gallery, selectedCategory]);

  const activeItem: GalleryItem | null =
    activeIndex !== null && visibleItems[activeIndex] ? visibleItems[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, visibleItems.length]);

  return (
    <div>
      <section className="bg-[#101C35] text-white border-b border-[#26354D] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <p className="hero-enter text-sm font-medium text-[#C5A15B] mb-3">
            Gallery
          </p>
          <h1
            className="hero-enter-1 font-display font-normal tracking-tight text-white max-w-2xl leading-[1.16]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
          >
            Seminars, award winners, posters &amp; learning tracks
          </h1>
          <p className="hero-enter-2 mt-3.5 text-base sm:text-lg text-[#D9DEE7] leading-relaxed max-w-2xl">
            Browse verified photographs from our seminars, STEM Olympiad Season 1 winners, official competition posters, and clearly labelled illustrative course visuals.
          </p>

          <div
            className="mt-8 inline-flex flex-wrap items-center gap-1 p-1 bg-[#26354D]/60 rounded-md border border-[#D9DEE7]/20"
            role="group"
            aria-label="Filter gallery by category"
          >
            {FILTER_OPTIONS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setActiveIndex(null);
                }}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#C5A15B] text-[#101C35] font-semibold'
                    : 'text-[#D9DEE7] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F6F7FA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          {visibleItems.length === 0 ? (
            <div className="bg-white border border-[#D9DEE7] rounded-xl p-12 text-center">
              <h2 className="text-lg font-semibold text-[#101C35]">
                No entries in this category yet
              </h2>
              <p className="mt-2 text-sm text-[#26354D]">
                Administrators can add verified photographs for {selectedCategory} in the Admin CMS.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {visibleItems.map((item, idx) => {
                const { isContain, matClass } = getItemPresentation(item);
                return (
                  <article
                    key={item.id}
                    className="group bg-white border border-[#D9DEE7] rounded-xl overflow-hidden flex flex-col card-lift hover:border-[#C5A15B]"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Open gallery view for ${item.title}`}
                      className={`block w-full text-left focus-visible:outline-offset-[-2px] ${isContain ? `${matClass} p-2` : ''}`}
                    >
                      <SafeImage
                        src={item.imageUrl}
                        alt={item.title}
                        aspectClass="aspect-[4/3]"
                        containerBgClass={matClass}
                        className={
                          isContain
                            ? 'w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]'
                            : 'w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]'
                        }
                        fallbackTitle={item.category}
                        fallbackNote="Verified photograph awaiting upload via Admin CMS."
                      />
                    </button>
                    <div className="p-5 flex-1 flex flex-col border-t border-[#D9DEE7]">
                      <p className="text-xs text-[#7F5F21] font-medium mb-1.5">
                        {item.category}
                        {item.isIllustrative
                          ? ' · Illustrative visual'
                          : item.category === 'Posters'
                            ? ' · Official poster'
                            : ' · Verified event photograph'}
                      </p>
                      <h2 className="text-lg font-semibold text-[#101C35] leading-snug">
                        {item.title}
                      </h2>
                      {item.caption && (
                        <p className="mt-2 text-sm text-[#26354D] leading-relaxed flex-1">
                          {item.caption}
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className="mt-4 self-start text-sm font-semibold text-[#101C35] hover:text-[#846326] underline decoration-[#C5A15B] underline-offset-4 transition-colors"
                      >
                        Open enlarged view
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem &&
        activeIndex !== null &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 bg-[#101C35]/92 flex items-center justify-center p-4 sm:p-8"
            onClick={() => setActiveIndex(null)}
          >
            <div
              className="lightbox-enter max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl border border-[#C5A15B]/40"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#101C35] text-white border-b border-[#26354D]">
                <div className="min-w-0">
                  <p className="text-xs text-[#C5A15B]">
                    {activeItem.category} · {activeIndex + 1} of {visibleItems.length}
                  </p>
                  <h2 className="font-sans text-sm sm:text-base font-semibold text-white truncate">
                    {activeItem.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close lightbox"
                  className="w-10 h-10 rounded-md border border-[#26354D] flex items-center justify-center text-[#D9DEE7] hover:text-white hover:bg-[#26354D] shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="bg-[#101C35]">
                <SafeImage
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  aspectClass="aspect-[16/10] max-h-[70vh]"
                  containerBgClass="bg-[#101C35]"
                  className="w-full h-full object-contain"
                  fallbackTitle={activeItem.title}
                  fallbackNote="Verified photograph has not been uploaded yet."
                />
              </div>

              <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#D9DEE7]">
                <p className="text-sm text-[#26354D] leading-relaxed max-w-2xl">
                  {activeItem.caption}
                </p>
                {visibleItems.length > 1 && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((activeIndex - 1 + visibleItems.length) % visibleItems.length)
                      }
                      aria-label="Previous image"
                      className="w-10 h-10 rounded-md border border-[#D9DEE7] flex items-center justify-center text-[#101C35] hover:bg-[#F6F7FA]"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIndex((activeIndex + 1) % visibleItems.length)}
                      aria-label="Next image"
                      className="w-10 h-10 rounded-md border border-[#D9DEE7] flex items-center justify-center text-[#101C35] hover:bg-[#F6F7FA]"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
