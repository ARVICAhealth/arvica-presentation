import { ReactNode } from 'react';
import { SlideWrapper } from '../SlideWrapper';

type Segment = {
  text: string;
  emphasize?: boolean;
};

function renderContribution(segments: Segment[]): ReactNode {
  return segments.map((seg, idx) => (
    <span key={idx}>
      {idx > 0 && ' + '}
      {seg.emphasize ? (
        <span className="font-black text-[#A855F7]">{seg.text}</span>
      ) : (
        seg.text
      )}
    </span>
  ));
}

export function Slide11Equity() {
  const scenarios = [
    {
      name: 'حالت اول',
      highlight: false,
      investorSegments: [
        { text: 'سخت‌افزار' },
        { text: 'نرم‌افزار' },
        { text: 'بیمه' },
        { text: 'ارتباطات فروش' },
      ] as Segment[],
      foundersContribution: 'طراحی و توسعه + هزینه دفتر کار + بدون حقوق + فروش',
      investorEquity: '۱۰٪',
      foundersEquity: '۹۰٪',
      tag: 'کمترین ریسک',
    },
    {
      name: 'حالت دوم',
      highlight: true,
      investorSegments: [
        { text: 'سخت‌افزار' },
        { text: 'نرم‌افزار' },
        { text: 'بیمه' },
        { text: 'ارتباطات فروش' },
        { text: 'اجاره دفتر', emphasize: true },
      ] as Segment[],
      foundersContribution: 'طراحی و توسعه + بدون حقوق + فروش',
      investorEquity: '۲۰٪',
      foundersEquity: '۸۰٪',
      tag: 'مدل پیشنهادی',
    },
    {
      name: 'حالت سوم',
      highlight: false,
      investorSegments: [
        { text: 'سخت‌افزار' },
        { text: 'نرم‌افزار' },
        { text: 'بیمه' },
        { text: 'ارتباطات فروش' },
        { text: 'خرید دفتر', emphasize: true },
        { text: 'حقوق', emphasize: true },
      ] as Segment[],
      foundersContribution: 'طراحی و توسعه + فروش',
      investorEquity: '۳۰٪',
      foundersEquity: '۷۰٪',
      tag: 'بیشترین ریسک',
    },
  ];

  return (
    <SlideWrapper
      slideNumber={8}
      category="شرایط معامله"
      title="مدل‌های مشارکت"
      subtitle="روش‌های همکاری در شرکت و تخصیص سهام"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {scenarios.map((sc) => (
          <div
            key={sc.name}
            className={`p-5 rounded-xl flex flex-col transition-all ${
              sc.highlight
                ? 'bg-[#0C0A14] border-2 border-[#00E5FF] shadow-[0_0_20px_rgba(0,229,255,0.15)] relative'
                : 'bg-[#0A0A10] border border-[#2A2438]'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-black text-[#FFFFFF]">{sc.name}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded font-bold ${
                  sc.highlight
                    ? 'bg-[#00E5FF] text-[#000000]'
                    : 'bg-[#2A2438] text-[#94A3B8]'
                }`}
              >
                {sc.tag}
              </span>
            </div>

            <div className="space-y-3 flex-1">
              <div className="border-b border-[#2A2438]/60 pb-2">
                <span className="text-sm text-[#00E5FF] font-bold block mb-1">
                  آورده سرمایه‌گذار
                </span>
                <span className="text-xs font-semibold text-[#CBD5E1] leading-snug block">
                  {renderContribution(sc.investorSegments)}
                </span>
              </div>

              <div className="border-b border-[#2A2438]/60 pb-2">
                <span className="text-sm text-[#00E5FF] font-bold block mb-1">
                  آورده بنیان‌گذاران
                </span>
                <span className="text-xs font-semibold text-[#CBD5E1] leading-snug block">
                  {sc.foundersContribution}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="text-center">
                  <span className="text-sm text-[#64748B] block">
                    سهم سرمایه‌گذار
                  </span>
                  <span className="text-xl font-black text-[#00E5FF] block mt-0.5">
                    {sc.investorEquity}
                  </span>
                </div>
                <div className="text-center">
                  <span className="text-sm text-[#64748B] block">
                    سهم بنیان‌گذاران
                  </span>
                  <span className="text-xl font-black text-[#FFFFFF] block mt-0.5">
                    {sc.foundersEquity}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SlideWrapper>
  );
}
