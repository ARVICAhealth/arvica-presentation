import { SlideWrapper } from '../SlideWrapper';
import { Calendar, UserCheck, Shield } from 'lucide-react';

export function Slide12RoadmapTeam() {
  const phases = [
    {
      phase: 'فاز ۱',
      timing: 'تا ۳ ماه',
      title: 'راه‌اندازی شرکت و اتمام ساخت محصول ۱',
      desc: 'تهیه ۲ عدد لپ‌تاپ، Cursor، Slack و Notion',
      cost: 'تهیه در اسرع وقت',
      active: true,
    },
    {
      phase: 'فاز ۲',
      timing: 'تا ۱ سال',
      title: 'فروش محصول ۱ و شروع ساخت محصول ۲',
      desc: 'تهیه کامل موارد باقی‌مانده OPEX و CAPEX و دفتر کار (در صورت وجود)',
      cost: 'تهیه پس از ۶ ماه',
      active: false,
    },
    {
      phase: 'فاز ۳',
      timing: 'بیشتر از ۱ سال',
      title: 'اتمام محصول ۱ و شروع ساخت محصولات ۳',
      desc: 'بزرگ‌تر کردن شرکت و افزایش دخل و خرج آن',
      cost: 'تهیه در صورت لزوم',
      active: false,
    },
  ];

  const team = [
    {
      name: 'روح‌الله حیدری',
      role: 'سرمایه‌گذار اصلی و عضو هیئت‌مدیره',
      icon: Shield,
      badge: 'استراتژی و حاکمیت',
    },
    {
      name: 'عرشیا فراهانی',
      role: 'بنیان‌گذار و CTO',
      icon: UserCheck,
      badge: 'معماری و مهندسی',
    },
    {
      name: 'پارسا خسروانی',
      role: 'هم‌بنیان‌گذار و CEO',
      icon: UserCheck,
      badge: 'محصول و عملیات بالینی',
    },
  ];

  return (
    <SlideWrapper
      slideNumber={9}
      category="اجرا و رهبری"
      title="برنامه اجرا"
      subtitle="مسیر راهبردی شرکت تا رسیدن به تمام اهداف"
    >
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {phases.map((ph, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-[#0A0A10] border border-[#2A2438] hover:border-[#00E5FF]/40 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5 text-sm font-bold text-[#00E5FF]">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{ph.phase}</span>
                </div>
                <span className="text-base text-[#94A3B8] bg-[#000000] px-2 py-0.5 rounded border border-[#2A2438]">
                  {ph.timing}
                </span>
              </div>
              <h4 className="text-base font-bold text-[#FFFFFF] mb-1">{ph.title}</h4>
              <p className="text-sm text-[#94A3B8] leading-relaxed">{ph.desc}</p>
              {ph.cost && (
                <div className="mt-3 pt-2 border-t border-[#2A2438]/60 text-sm font-bold text-[#00E5FF] text-center">
                  {ph.cost}
                </div>
              )}
            </div>
          ))}
        </div>

        <div>
          <div className="text-sm tracking-wide text-[#64748B] mb-2 text-center">
            سمت‌ها و مسئولیت‌ها
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {team.map((member, idx) => {
              const Icon = member.icon;
              return (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#0C0C12] border border-[#2A2438] flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-base font-bold text-[#FFFFFF]">{member.name}</div>
                      <div className="text-xs text-[#00E5FF]">{member.role}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0C0A14] border border-[#00E5FF]/50 shadow-[0_0_20px_rgba(0,229,255,0.12)] text-center">
          <p className="text-base md:text-lg font-medium text-[#A855F7] leading-relaxed">
            آرویکا نرم‌افزار نمی‌سازد. ما زیرساختی می‌سازیم که نظام سلامت بالینی ایران هرگز نداشته و به‌شدت به آن نیاز دارد.
          </p>
        </div>
      </div>
    </SlideWrapper>
  );
}
