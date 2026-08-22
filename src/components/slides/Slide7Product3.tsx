import { SlideWrapper } from '../SlideWrapper';
import { FlaskConical, Stethoscope, Building2, User } from 'lucide-react';

export function Slide7Product3() {
  const nodes = [
    {
      icon: FlaskConical,
      title: 'اتوماتیک کردن آزمایشگاه',
      points: [
        'اتوماسیون وظایف پرسنل پذیرش و جواب‌دهی',
        'کاهش دخالت دستی در فرایندهای تکراری',
        'دستیار AI برای مدیریت و نظارت عملیات',
      ],
      color: '#00E5FF',
    },
    {
      icon: Stethoscope,
      title: 'پزشک',
      points: [
        'تحویل ساختاریافته و سریع نتیجه',
        'تحلیل افتراقی هدایت‌شده با AI',
        'پیشنهاد مسیر پیگیری بالینی',
      ],
      color: '#38BDF8',
    },
    {
      icon: Building2,
      title: 'بیمارستان',
      points: [
        'همگام‌سازی با HIS بیمارستان',
        'کمک تصمیم‌یار پرسنل بالینی',
        'یکپارچگی جریان داده آزمایشگاهی',
      ],
      color: '#818CF8',
    },
    {
      icon: User,
      title: 'بیمار',
      points: [
        'خلاصه سلامت به زبان ساده',
        'یادآور پیگیری و مراقبت پیشگیرانه',
        'دسترسی آسان به نتایج و راهنمایی',
      ],
      color: '#34D399',
    },
  ];

  return (
    <SlideWrapper
      slideNumber={4}
      category="گسترش اکوسیستم"
      title="محصول سوم: فراتر از آزمایشگاه"
      titleBadge="اولویت سوم | نامحدود"
      subtitle="گسترش زیرساخت هوش مصنوعی آرویکا به بیمارستان، کلینیک و گردش‌کار پزشک."
    >
      <div className="flex flex-col">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#0A0A10] border border-[#2A2438] relative">
          <div className="text-center mb-4">
            <span className="text-xs tracking-wide text-[#64748B]">
              معماری شبکه بالینی دوطرفه
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 relative z-10">
            {nodes.map((node, idx) => {
              const Icon = node.icon;
              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#0E0E16] border border-[#2A2438] hover:border-[#00E5FF]/50 transition-all relative flex flex-col"
                >
                  <div className="mb-3 shrink-0">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center border"
                      style={{
                        backgroundColor: `${node.color}15`,
                        borderColor: `${node.color}40`,
                        color: node.color,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h4 className="text-lg font-bold text-white mb-3 leading-snug">
                    {node.title}
                  </h4>

                  <ul className="flex flex-col gap-2 flex-1 list-none m-0 p-0">
                    {node.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm text-[#94A3B8] leading-relaxed"
                      >
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: node.color }}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SlideWrapper>
  );
}
