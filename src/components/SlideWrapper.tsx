import { ReactNode, useMemo } from 'react';
import { motion } from 'motion/react';

interface SlideWrapperProps {
  slideNumber: number;
  totalSlides?: number;
  category?: string;
  title?: string;
  subtitle?: string;
  titleBadge?: string;
  children: ReactNode;
  isCover?: boolean;
}

export function SlideWrapper({
  title,
  subtitle,
  titleBadge,
  children,
  isCover = false,
}: SlideWrapperProps) {
  const isPdfMode = useMemo(
    () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('pdf'),
    []
  );

  return (
    <motion.div
      initial={isPdfMode ? false : { opacity: 0, y: 12 }}
      whileInView={isPdfMode ? undefined : { opacity: 1, y: 0 }}
      viewport={isPdfMode ? undefined : { once: true, amount: 0.15 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="relative w-full text-white flex flex-col py-8 sm:py-10 md:py-12 px-4 sm:px-5 md:px-6 lg:px-8 select-none font-farsi bg-[radial-gradient(ellipse_120%_80%_at_100%_0%,rgba(168,85,247,0.12),transparent_55%),radial-gradient(ellipse_100%_70%_at_0%_100%,rgba(0,229,255,0.08),transparent_50%),#000000]"
      dir="rtl"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-l from-transparent via-[#00E5FF]/50 to-transparent pointer-events-none" />

      {!isCover && (title || subtitle) && (
        <div className="relative z-10 border-b border-[#2A2438] pb-2 sm:pb-3 mb-4 sm:mb-5 shrink-0">
          {(title || titleBadge) && (
            <div className="flex items-center justify-between gap-2.5 sm:gap-3 flex-wrap">
              {title && (
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#A855F7] tracking-tight leading-tight">
                  {title}
                </h2>
              )}
              {titleBadge && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#00E5FF]/15 border border-[#00E5FF]/50 text-[#00E5FF] text-sm font-bold tracking-wide shrink-0 ms-auto">
                  <span className="w-2 h-2 rounded-full bg-[#00E5FF]" />
                  {titleBadge}
                </div>
              )}
            </div>
          )}
          {subtitle && (
            <p className="text-xs sm:text-sm md:text-base text-white/70 mt-1.5 font-normal max-w-3xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      )}

      <div className="relative z-10 flex flex-col">
        {children}
      </div>
    </motion.div>
  );
}
