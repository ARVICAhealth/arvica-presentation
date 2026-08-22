import { SlideWrapper } from '../SlideWrapper';

function MarketTermLabel({
  label,
  hint,
  className,
}: {
  label: string;
  hint: string;
  className?: string;
}) {
  return (
    <span className={`group/term relative inline-flex cursor-help ${className ?? ''}`}>
      <span className="border-b border-dotted border-current/40 pb-0.5 transition-colors group-hover/term:border-[#00E5FF] group-hover/term:text-white">
        {label}
      </span>
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-[calc(100%+0.5rem)] right-0 z-20 w-max max-w-[15rem] rounded-lg border border-[#2A2438] bg-[#0A0A12] px-3 py-2 text-xs font-normal leading-relaxed text-[#E2E8F0] opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-opacity duration-200 group-hover/term:opacity-100 sm:max-w-xs"
      >
        {hint}
      </span>
    </span>
  );
}

export function Slide8Market() {
  return (
    <SlideWrapper
      slideNumber={5}
      category="چشم‌انداز بازار"
      title="بازاری بزرگ و کم‌خدمت"
      subtitle="تعداد زیاد آزمایشگاه ها به همراه نبود رقیب مدرن = پتانسیل سود دهی"
    >
      <div className="flex flex-col items-center w-full gap-2.5">
        <div className="text-sm tracking-wide text-[#64748B] mb-1 text-center">
          چارچوب اندازه‌گیری بازار (ایران)
        </div>

        <div className="w-full max-w-3xl p-4 sm:p-5 rounded-xl bg-[#101018] border border-[#2A2438] space-y-1">
          <div className="flex items-center justify-between gap-3">
            <MarketTermLabel
              className="text-sm font-bold text-[#94A3B8]"
              label="TAM (کل بازار قابل دسترس)"
              hint="کل بازار ممکن — اگر همه مشتریان بالقوه بخرند، بازار چقدر بزرگ است؟"
            />
            <span className="text-base font-mono-num font-bold text-[#FFFFFF]">7,000+ Labs</span>
          </div>
          <p className="text-sm text-[#94A3B8]">
            همه آزمایشگاه‌های تشخیصی، مراکز پاتولوژی و بخش‌های آزمایشگاهی بیمارستانی در ایران.
          </p>
        </div>

        <div className="w-[92%] max-w-[42rem] p-4 sm:p-5 rounded-xl bg-[#14121F] border border-[#00E5FF]/30 space-y-1">
          <div className="flex items-center justify-between gap-3">
            <MarketTermLabel
              className="text-sm font-bold text-[#00E5FF]"
              label="SAM (بازار قابل خدمت)"
              hint="بخشی از کل بازار که واقعاً به محصول و مدل کسب‌وکار شما می‌خورد."
            />
            <span className="text-base font-mono-num font-bold text-[#00E5FF]">2,400+ Labs</span>
          </div>
          <p className="text-sm text-[#94A3B8]">
            آزمایشگاه‌های خصوصی، پرترافیک و آماده‌فناوری در کلان‌شهرهای اصلی.
          </p>
        </div>

        <div className="w-[84%] max-w-[38rem] p-4 sm:p-5 rounded-xl bg-[#1A1230] border border-[#00E5FF] space-y-1 shadow-[0_0_15px_rgba(0,229,255,0.15)]">
          <div className="flex items-center justify-between gap-3">
            <MarketTermLabel
              className="text-sm font-black text-white"
              label="SOM (بازار قابل دستیابی)"
              hint="هدف واقع‌بینانه — در ۱ تا ۳ سال اول واقعاً به چند مشتری می‌رسید؟"
            />
            <span className="text-lg font-mono-num font-black text-[#00E5FF]">350+ Labs</span>
          </div>
          <p className="text-sm text-[#E2E8F0]">
            هدف سال ۱ تا ۳ از طریق فروش مستقیم و یکپارچگی با آزمایشگاه‌های همکار.
          </p>
        </div>
      </div>
    </SlideWrapper>
  );
}
