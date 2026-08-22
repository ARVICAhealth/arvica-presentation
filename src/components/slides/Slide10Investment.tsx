import { SlideWrapper } from '../SlideWrapper';
import { Laptop, Cpu } from 'lucide-react';

export function Slide10Investment() {
  const capexItems = [
    { name: 'دو عدد لپ‌تاپ', cost: '~۱٬۵۰۰ میلیون تومان' },
    { name: 'دو عدد مک مینی', cost: '~۱٬۱۰۰ میلیون تومان' },
    { name: 'تجهیزات جانبی', cost: '~۴۰۰ میلیون تومان' },
  ];

  const opexItems = [
    { name: 'OpenAI + Anthropic', cost: '~۷۲ میلیون تومان/ماه' },
    { name: 'Cursor', cost: '~۳۶۵ میلیون تومان/سال' },
    { name: 'Slack + Notion', cost: '~۱۴۸ میلیون تومان/سال' },
  ];

  const notes = [
    'هزینه نهایی احتمالاً کمتر خواهد بود (مخصوصاً برای سخت‌افزار)',
    'ارقام بر اساس دلار ۱۹۰ هزار تومانی و سایت دیجی‌کالا محاسبه شده‌اند',
    'در صورتی که اشتراک‌های ماهانه برای Notion + Slack + Cursor تهیه شود، ۱۹٪ به رقم کل OPEX اضافه خواهد شد',
  ];

  return (
    <SlideWrapper
      slideNumber={7}
      category="درخواست مالی"
      title="چه چیزی می‌خواهیم"
      subtitle="پیش نیاز های اولیه برای پیشبرد اهداف"
    >
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 rounded-xl bg-[#0A0A10] border border-[#2A2438] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF]">
                    <Laptop className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#FFFFFF]">CAPEX</h3>
                    <span className="text-base text-[#94A3B8]">سخت‌افزار</span>
                  </div>
                </div>
                <span className="text-sm font-bold text-[#00E5FF] bg-[#00E5FF]/10 px-2 py-0.5 rounded">
                  یک‌باره
                </span>
              </div>

              <div className="space-y-2 mt-4">
                {capexItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-[#000000] border border-[#2A2438]/60 text-sm gap-2"
                  >
                    <span className="text-[#CBD5E1]">{item.name}</span>
                    <span className="font-bold text-[#FFFFFF] shrink-0">{item.cost}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#2A2438] flex items-center justify-between">
              <span className="text-sm text-[#94A3B8]">جمع کل:</span>
              <div className="text-base md:text-lg font-black text-[#00E5FF]">
                ~۳ میلیارد تومان
              </div>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#0A0A10] border border-[#2A2438] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF]">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#FFFFFF]">OPEX</h3>
                    <span className="text-base text-[#94A3B8]">نرم‌افزار</span>
                  </div>
                </div>
                <span className="text-sm font-bold text-[#00E5FF] bg-[#00E5FF]/10 px-2 py-0.5 rounded">
                  ماهانه/سالانه
                </span>
              </div>

              <div className="space-y-2 mt-4">
                {opexItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-[#000000] border border-[#2A2438]/60 text-sm gap-2"
                  >
                    <span className="text-[#CBD5E1]">{item.name}</span>
                    <span className="font-bold text-[#FFFFFF] shrink-0">{item.cost}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#2A2438] flex items-center justify-between">
              <span className="text-sm text-[#94A3B8]">جمع کل:</span>
              <div className="text-base md:text-lg font-black text-[#00E5FF]">
                ~۱۱۵ میلیون تومان/ماه
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0C0C12] border border-[#2A2438] text-sm text-[#94A3B8]">
          <ul className="flex flex-col gap-1.5 list-none m-0 p-0">
            {notes.map((note) => (
              <li key={note} className="flex items-start gap-2 leading-relaxed">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#00E5FF] shrink-0" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SlideWrapper>
  );
}
