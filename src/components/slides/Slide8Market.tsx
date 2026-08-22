import { SlideWrapper } from '../SlideWrapper';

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
            <span className="text-sm font-bold text-[#94A3B8]">TAM (کل بازار قابل دسترس)</span>
            <span className="text-base font-mono-num font-bold text-[#FFFFFF]">7,000+ Labs</span>
          </div>
          <p className="text-sm text-[#94A3B8]">
            همه آزمایشگاه‌های تشخیصی، مراکز پاتولوژی و بخش‌های آزمایشگاهی بیمارستانی در ایران.
          </p>
        </div>

        <div className="w-[92%] max-w-[42rem] p-4 sm:p-5 rounded-xl bg-[#14121F] border border-[#00E5FF]/30 space-y-1">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-bold text-[#00E5FF]">SAM (بازار قابل خدمت)</span>
            <span className="text-base font-mono-num font-bold text-[#00E5FF]">2,400+ Labs</span>
          </div>
          <p className="text-sm text-[#94A3B8]">
            آزمایشگاه‌های خصوصی، پرترافیک و آماده‌فناوری در کلان‌شهرهای اصلی.
          </p>
        </div>

        <div className="w-[84%] max-w-[38rem] p-4 sm:p-5 rounded-xl bg-[#1A1230] border border-[#00E5FF] space-y-1 shadow-[0_0_15px_rgba(0,229,255,0.15)]">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-black text-white">SOM (بازار قابل دستیابی)</span>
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
