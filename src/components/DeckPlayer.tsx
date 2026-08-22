import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import Lenis from 'lenis';
import { SLIDES_LIST } from '../data/slidesList';
import { ExportPdfButton } from './ExportPdfButton';
import { Logo } from './Logo';

const HEADER_H = '3.75rem';

export function DeckPlayer() {
  const isPdfMode = useMemo(
    () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('pdf'),
    []
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const lenisRef = useRef<Lenis | null>(null);
  const isScrollingProgrammatically = useRef(false);

  const totalSections = SLIDES_LIST.length;

  useEffect(() => {
    document.documentElement.classList.toggle('pdf-export-mode', isPdfMode);
    document.body.classList.toggle('pdf-export-mode', isPdfMode);
    return () => {
      document.documentElement.classList.remove('pdf-export-mode');
      document.body.classList.remove('pdf-export-mode');
    };
  }, [isPdfMode]);

  const scrollToSection = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(idx, totalSections - 1));
      const section = sectionRefs.current[clamped];
      if (!section) return;

      isScrollingProgrammatically.current = true;
      setCurrentIndex(clamped);

      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(section, {
          offset: 0,
          duration: 1,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          onComplete: () => {
            isScrollingProgrammatically.current = false;
          },
        });
      } else {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.setTimeout(() => {
          isScrollingProgrammatically.current = false;
        }, 700);
      }
    },
    [totalSections]
  );

  const handleNext = useCallback(() => {
    scrollToSection(currentIndex + 1);
  }, [currentIndex, scrollToSection]);

  const handlePrev = useCallback(() => {
    scrollToSection(currentIndex - 1);
  }, [currentIndex, scrollToSection]);

  useEffect(() => {
    if (isPdfMode) return;

    const wrapper = scrollRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return;

    const lenis = new Lenis({
      wrapper,
      content,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      syncTouch: true,
      touchMultiplier: 1.2,
      wheelMultiplier: 0.9,
      autoRaf: true,
    });

    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isPdfMode]);

  useEffect(() => {
    if (isPdfMode) return;

    const root = scrollRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isScrollingProgrammatically.current) return;

        const best = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!best) return;

        const idx = sectionRefs.current.findIndex((el) => el === best.target);
        if (idx >= 0) {
          setCurrentIndex((prev) => (prev === idx ? prev : idx));
        }
      },
      { root, threshold: [0.2, 0.4, 0.6], rootMargin: '-20% 0px -40% 0px' }
    );

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [totalSections, isPdfMode]);

  useEffect(() => {
    if (isPdfMode) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      switch (e.key) {
        case 'ArrowDown':
        case 'ArrowLeft':
        case 'PageDown':
          e.preventDefault();
          handleNext();
          break;
        case 'ArrowUp':
        case 'ArrowRight':
        case 'PageUp':
          e.preventDefault();
          handlePrev();
          break;
        case 'Home':
          e.preventDefault();
          scrollToSection(0);
          break;
        case 'End':
          e.preventDefault();
          scrollToSection(totalSections - 1);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, scrollToSection, totalSections, isPdfMode]);

  return (
    <div
      className={`${
        isPdfMode ? 'min-h-screen overflow-visible' : 'h-[100dvh] overflow-hidden'
      } bg-black text-white select-none relative`}
      dir="rtl"
      style={{ ['--header-h' as string]: isPdfMode ? '0px' : HEADER_H }}
    >
      {!isPdfMode && (
        <header className="no-print fixed top-0 inset-x-0 h-[var(--header-h)] border-b border-[#2A2438] px-3 sm:px-5 flex items-center z-50 bg-black/95 backdrop-blur-md">
          <button
            type="button"
            className="relative z-10 flex items-center gap-2 sm:gap-3 cursor-pointer bg-transparent border-0 p-0 shrink-0"
            onClick={() => scrollToSection(0)}
          >
            <Logo size="sm" />
            <span className="text-sm font-bold tracking-widest text-white font-mono-num hidden sm:inline">
              ARVICA
            </span>
          </button>

          <nav
            className="absolute inset-x-0 flex items-center justify-center pointer-events-none"
            aria-label="بخش‌های صفحه"
          >
            <div className="pointer-events-auto flex items-center gap-0.5 sm:gap-1 max-w-[calc(100%-8rem)] sm:max-w-[calc(100%-12rem)] overflow-x-auto scrollbar-none px-2">
              {SLIDES_LIST.map((slide, idx) => {
                const isActive = idx === currentIndex;

                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => scrollToSection(idx)}
                    title={slide.title}
                    aria-label={slide.title}
                    aria-current={isActive ? 'true' : undefined}
                    className={`shrink-0 whitespace-nowrap rounded-md px-2.5 sm:px-3 py-1.5 text-sm sm:text-base font-farsi font-bold transition-all border cursor-pointer ${
                      isActive
                        ? 'bg-[#00E5FF]/15 border-[#00E5FF]/50 text-[#00E5FF]'
                        : 'bg-transparent border-transparent text-white/55 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {slide.navTitle}
                  </button>
                );
              })}
            </div>
          </nav>
        </header>
      )}

      <div
        ref={scrollRef}
        className={
          isPdfMode
            ? 'relative z-10 overflow-visible'
            : 'deck-scroll absolute inset-0 z-10'
        }
        style={isPdfMode ? undefined : { paddingTop: 'var(--header-h)' }}
      >
        <div ref={contentRef} className="deck-scroll-content">
          {SLIDES_LIST.map((slide, idx) => {
            const SlideComp = slide.component;
            const isLast = idx === totalSections - 1;

            return (
              <section
                key={slide.id}
                id={`section-${slide.id}`}
                ref={(el) => {
                  sectionRefs.current[idx] = el;
                }}
                className="page-section"
              >
                <SlideComp />

                {!isPdfMode && isLast && (
                  <div className="no-print w-full flex flex-col items-center gap-3 py-10 px-4">
                    <ExportPdfButton />
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
