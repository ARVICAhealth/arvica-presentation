import { SlideWrapper } from '../SlideWrapper';
import { Layers, CreditCard, PlusCircle } from 'lucide-react';

export function Slide9BusinessModel() {
  const packs = [
    {
      name: 'اکو',
      desc: 'سیستم با ویژگی‌های پایه بدون هوش مصنوعی',
      plusName: 'اکو',
      plusDesc: 'اضافه شدن سیستم هوش مصنوعی',
    },
    {
      name: 'پرو',
      desc: 'سیستم با ویژگی‌های بیشتر بدون هوش مصنوعی',
      plusName: 'پرو',
      plusDesc: 'اضافه شدن سیستم هوش مصنوعی',
    },
    {
      name: 'اولترا',
      desc: 'تمام امکانات بدون هوش مصنوعی',
      plusName: 'اولترا',
      plusDesc: 'اضافه شدن سیستم هوش مصنوعی',
    },
  ];

  return (
    <SlideWrapper
      slideNumber={6}
      category="استراتژی درآمد"
      title="چگونه درآمد می‌سازیم"
      subtitle="فروش به صورت اشتراک | مجوز ویژگی"
    >
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 rounded-xl bg-[#0A0A10] border border-[#2A2438] hover:border-[#00E5FF]/40 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF]">
                  <CreditCard className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold text-[#00E5FF] bg-[#00E5FF]/10 px-2.5 py-0.5 rounded font-mono-num">
                  SaaS
                </span>
              </div>

              <h3 className="text-2xl font-bold text-[#FFFFFF] mb-2 tracking-tight">
                اشتراک
              </h3>

              <p className="text-base text-[#94A3B8] leading-relaxed mb-4">
                به صورت سالیانه یا ماهانه اشتراک دریافت می‌شود (مثلاً هزینه اشتراک چت‌بات هوش مصنوعی سالیانه X تومان است)
              </p>
            </div>

            <div className="pt-3 border-t border-[#2A2438] flex items-center justify-between text-sm">
              <span className="text-[#94A3B8]">مدل صورتحساب:</span>
              <span className="text-[#FFFFFF] font-bold">به ازای آزمایشگاه</span>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#0A0A10] border border-[#2A2438] hover:border-[#00E5FF]/40 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF]">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold text-[#00E5FF] bg-[#00E5FF]/10 px-2.5 py-0.5 rounded font-mono-num">
                  License
                </span>
              </div>

              <h3 className="text-2xl font-bold text-[#FFFFFF] mb-2 tracking-tight">
                مجوز
              </h3>

              <p className="text-base text-[#94A3B8] leading-relaxed mb-4">
                فروش به ازای هر ویژگی موجود در سیستم (مثلاً برای دسترسی به سیستم AI مخصوص پرسنل باید X تومان پرداخت شود)
              </p>
            </div>

            <div className="pt-3 border-t border-[#2A2438] flex items-center justify-between text-sm">
              <span className="text-[#94A3B8]">مدل صورتحساب:</span>
              <span className="text-[#FFFFFF] font-bold">به ازای ویژگی</span>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0C0C12] border border-[#2A2438]">
          <div className="flex items-center gap-2 mb-3 text-sm font-bold text-[#00E5FF] tracking-wide">
            <PlusCircle className="w-3.5 h-3.5" /> فروش به صورت پک
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-[#CBD5E1]">
            {packs.map((pack) => (
              <div
                key={pack.name}
                className="flex flex-col gap-2 bg-[#000000] p-3 rounded-lg border border-[#2A2438]/60"
              >
                <div className="leading-relaxed">
                  <span className="font-bold text-white">{pack.name}</span>
                  <span className="text-[#94A3B8]"> ({pack.desc})</span>
                </div>
                <div className="leading-relaxed border-t border-[#2A2438]/60 pt-2">
                  <span className="font-bold text-[#00E5FF]">
                    {pack.plusName}+
                  </span>
                  <span className="text-[#94A3B8]"> ({pack.plusDesc})</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideWrapper>
  );
}
