import { SlideWrapper } from '../SlideWrapper';
import { XCircle, CheckCircle2, X, Check } from 'lucide-react';

export function Slide6Product2() {
  const legacyTags = [
    'اجرای کند',
    'فقط محلی',
    'بدون هوش مصنوعی',
    'رابط کاربری ضعیف',
    'بدون نوآوری',
    'بدون تعامل هدفمند با دستگاه‌ها',
    'تعریف هزینه برای هر ویژگی ساده',
    'بدون اتوماسیون',
    'سیستم جواب‌دهی ضعیف',
  ];

  const arvicaTags = [
    'بهینه‌سازی و افزایش سرعت',
    'به صورت محلی و وب‌محور',
    'هوشمند و تمام‌اتوماتیک',
    'حداقل دخالت دست',
    'همگام‌سازی با محصول اول',
    'استفاده بهینه از داده‌های دستگاه‌ها',
    'سیستم کمک تصمیم‌یار مسئول فنی',
    'سیستم کمک تصمیم‌یار پزشک',
    'سیستم کمک تصمیم‌یار پرسنل',
  ];

  return (
    <SlideWrapper
      slideNumber={3}
      category="معماری هسته"
      title="محصول دوم: سیستم اطلاعات آزمایشگاهی نسل بعد"
      titleBadge="اولویت دوم | هدف ۱ سال آینده"
      subtitle="جایگزینی سیستم‌های قدیمی با سیستم‌های هوشمند و اتوماتیک جدید"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
        <div className="p-4 sm:p-5 rounded-xl bg-[#0C0C12] border border-red-500/30 flex flex-col">
          <div className="flex items-center justify-between mb-4 border-b border-red-500/20 pb-3">
            <div className="flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-400 shrink-0" />
              <span className="text-sm sm:text-base font-bold text-red-400 tracking-wide">
                LIS فعلی (قدیمی)
              </span>
            </div>
            <span className="text-xs text-[#64748B] font-farsi">وضع موجود</span>
          </div>

          <ul className="flex flex-col gap-1.5 sm:gap-2 list-none m-0 p-0">
            {legacyTags.map((tag, idx) => (
              <li
                key={tag}
                className="flex items-center gap-3 rounded-lg bg-red-500/[0.07] border border-red-500/15 px-3 py-2 sm:py-2.5"
              >
                <span className="w-6 h-6 rounded-md bg-red-500/15 border border-red-500/25 flex items-center justify-center shrink-0">
                  <X className="w-3.5 h-3.5 text-red-400" />
                </span>
                <span className="text-sm font-mono-num text-red-400/70 shrink-0 w-5">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-sm sm:text-base text-red-100/90 leading-snug">
                  {tag}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 sm:p-5 rounded-xl bg-[#0C0A14] border border-[#00E5FF]/40 shadow-[0_0_20px_rgba(0,229,255,0.1)] flex flex-col">
          <div className="flex items-center justify-between mb-4 border-b border-[#00E5FF]/20 pb-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#00E5FF] shrink-0" />
              <span className="text-sm sm:text-base font-bold text-[#00E5FF] tracking-wide">
                LIS آرویکا (نسل بعد)
              </span>
            </div>
            <span className="text-xs text-[#00E5FF] font-bold font-farsi">آینده</span>
          </div>

          <ul className="flex flex-col gap-1.5 sm:gap-2 list-none m-0 p-0">
            {arvicaTags.map((tag, idx) => (
              <li
                key={tag}
                className="flex items-center gap-3 rounded-lg bg-[#00E5FF]/[0.07] border border-[#00E5FF]/20 px-3 py-2 sm:py-2.5"
              >
                <span className="w-6 h-6 rounded-md bg-[#00E5FF]/15 border border-[#00E5FF]/30 flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-[#00E5FF]" />
                </span>
                <span className="text-sm font-mono-num text-[#00E5FF]/70 shrink-0 w-5">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-sm sm:text-base text-[#E0F7FF] leading-snug font-medium">
                  {tag}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SlideWrapper>
  );
}
