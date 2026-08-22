import { SlideWrapper } from '../SlideWrapper';
import {
  Sparkles,
  Send,
  FileText,
  Network,
  LayoutDashboard,
  Settings2,
  Bot,
  MessageCircleHeart,
} from 'lucide-react';

export function Slide5Product1() {
  const features = [
    {
      icon: Sparkles,
      title: 'پذیرش هوشمند خودکار',
      desc: 'پذیرش اتوماتیک به کمک هوش مصنوعی',
    },
    {
      icon: Send,
      title: 'تحویل هوشمند نتیجه',
      desc: 'ارسال جواب اتوماتیک و اختصاصی توسط هوش مصنوعی',
    },
    {
      icon: FileText,
      title: 'تفسیر نتیجه بیمار',
      desc: 'توضیح ساده با هوش مصنوعی؛ تبدیل بیومارکر خام به درک روشن.',
    },
    {
      icon: Network,
      title: 'یکپارچگی شبکه شرکا',
      desc: 'ارتباط سه جانبه آزمایشگاه + پزشک + مراکز همکار',
    },
    {
      icon: LayoutDashboard,
      title: 'داشبورد CRM اختصاصی',
      desc: 'مدیریت و مشاهده کامل فرایند اکوسیستم',
    },
    {
      icon: Settings2,
      title: 'پنل مدیریت اختصاصی',
      desc: 'مدیریت کامل محتوا و انجام تغییرات اکوسیستم توسط آزمایشگاه بدون دخالت دیگران',
    },
    {
      icon: Bot,
      title: 'هوش مصنوعی مدیریتی',
      desc: 'سیستم هوش مصنوعی دستیار پذیرش، جواب‌دهی و مدیریت',
    },
    {
      icon: MessageCircleHeart,
      title: 'هوش مصنوعی بیمار',
      desc: 'پرسش و پاسخ و انجام کلیه فرایندهای آزمایشگاهی با AI',
    },
  ];

  return (
    <SlideWrapper
      slideNumber={2}
      category="محصولات"
      title="محصول اول: پلتفرم مدیریت هوشمند آزمایشگاه"
      titleBadge="اولویت اول | هدف ۳ ماه آینده"
      subtitle="لایه عملیاتی اولیه که بیمار، پرسنل و شرکای بیرونی را به‌سادگی متصل می‌کند."
    >
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="p-3.5 sm:p-4 rounded-xl bg-[#0A0A10] border border-[#2A2438] hover:border-[#00E5FF]/40 transition-all flex flex-col gap-2 group"
              >
                <div className="flex items-center justify-between gap-2 shrink-0">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#00E5FF]/10 border border-[#00E5FF]/20 flex items-center justify-center text-[#00E5FF] group-hover:scale-105 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-lg sm:text-xl font-black font-mono-num text-[#00E5FF] tracking-tight">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <h4 className="text-base font-bold text-white leading-snug">
                  {feature.title}
                </h4>

                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </SlideWrapper>
  );
}
