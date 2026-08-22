import { SlideWrapper } from '../SlideWrapper';
import { Logo } from '../Logo';

export function Slide2Name() {
  const acrostic = [
    { letter: 'A', word: 'Advanced', farsi: 'پیشرفته' },
    { letter: 'R', word: 'Reliable', farsi: 'اطمینان' },
    { letter: 'V', word: 'Vital', farsi: 'حیات' },
    { letter: 'I', word: 'Intelligence', farsi: 'هوشمندی' },
    { letter: 'C', word: 'Clinical', farsi: 'بالینی' },
    { letter: 'A', word: 'Architecture', farsi: 'معماری' },
  ];

  return (
    <SlideWrapper slideNumber={1} isCover={true}>
      <div className="flex flex-col gap-5 sm:gap-6">
        <div className="flex justify-center drop-shadow-[0_0_40px_rgba(168,85,247,0.25)]">
          <Logo
            variant="full"
            size="xl"
            className="max-w-full w-auto h-14 sm:h-16 md:h-20 lg:h-24"
          />
        </div>

        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#A855F7] tracking-tight">
            آرویکا یعنی چه؟
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3 md:gap-4">
          {acrostic.map((item, index) => (
            <div
              key={index}
              className="flex items-center p-3 sm:p-3.5 md:p-4 rounded-xl bg-[#0C0C12] border border-[#2A2438] hover:border-[#00E5FF]/40 transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF] font-mono-num text-xl font-black shrink-0">
                  {item.letter}
                </div>
                <span className="text-lg md:text-xl font-bold text-[#00E5FF] tracking-tight flex items-center gap-2 flex-wrap min-w-0">
                  <span>{item.farsi}</span>
                  <span className="text-white/30 font-normal">|</span>
                  <span className="font-mono-num text-base md:text-lg text-[#00E5FF] font-semibold">
                    {item.word}
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center space-y-1.5 sm:space-y-2 px-2">
          <p className="text-sm sm:text-base md:text-lg font-semibold text-[#CBD5E1] leading-relaxed">
            معماری بالینی هوشمند پیشرفته و مطمئن حیات محور
          </p>
          <p className="text-sm sm:text-base md:text-lg font-semibold text-[#00E5FF]/90 font-mono-num leading-relaxed">
            Advanced and Reliable Vital Clinical Intelligent Architecture
          </p>
        </div>
      </div>
    </SlideWrapper>
  );
}
