import { useState, useEffect } from 'react';
import { Loader2, CheckCircle2 } from 'lucide-react';

export function ExportPdfButton() {
  const [isExporting, setIsExporting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dots, setDots] = useState('.');

  useEffect(() => {
    if (!isExporting) {
      setDots('.');
      return;
    }

    const dotTimer = window.setInterval(() => {
      setDots((prev) => (prev === '.' ? '..' : prev === '..' ? '...' : '.'));
    }, 400);

    return () => window.clearInterval(dotTimer);
  }, [isExporting]);

  useEffect(() => {
    if (!isExporting) {
      setProgress(0);
      return;
    }

    setProgress(6);
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 92) return prev;
        const step = prev < 40 ? 3.5 : prev < 70 ? 2 : 0.8;
        return Math.min(92, prev + step);
      });
    }, 350);

    return () => window.clearInterval(timer);
  }, [isExporting]);

  const handleExport = async () => {
    if (isExporting) return;
    setIsExporting(true);
    setIsSuccess(false);
    setProgress(6);

    try {
      const res = await fetch('/api/export-pdf', { method: 'GET' });
      if (!res.ok) {
        let detail = 'ساخت PDF ناموفق بود';
        try {
          const data = (await res.json()) as { error?: string };
          if (data.error) detail = data.error;
        } catch {
          /* ignore */
        }
        throw new Error(detail);
      }

      setProgress(96);
      const blob = await res.blob();
      setProgress(100);

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ARVICA_Presentation.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);

      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 3500);
    } catch (err) {
      console.error('PDF export error:', err);
      alert(
        err instanceof Error
          ? err.message
          : 'ساخت PDF ناموفق بود. مطمئن شوید Chrome/Edge نصب است و سرور dev در حال اجراست.'
      );
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <>
      <button
        id="btn-export-pdf"
        onClick={handleExport}
        disabled={isExporting}
        aria-label="PDF"
        className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#00E5FF] text-black font-bold text-sm md:text-base shadow-[0_0_28px_rgba(0,229,255,0.35),0_0_48px_rgba(168,85,247,0.25)] hover:shadow-[0_0_40px_rgba(0,229,255,0.5),0_0_60px_rgba(168,85,247,0.35)] hover:scale-105 active:scale-95 transition-all cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed border-2 border-[#A855F7]/40 select-none"
      >
        {isExporting ? (
          <Loader2 className="w-5 h-5 animate-spin text-[#000000]" />
        ) : isSuccess ? (
          <CheckCircle2 className="w-5 h-5 text-[#000000]" />
        ) : (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-[#000000]"
            aria-hidden="true"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
        )}
        <span className="font-extrabold font-mono-num tracking-wide">PDF</span>
      </button>

      {isExporting && (
        <div className="fixed inset-0 z-50 bg-[#000000]/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0C0C12] border border-[#00E5FF]/40 rounded-2xl p-6 md:p-8 max-w-md w-full shadow-[0_20px_50px_rgba(0,0,0,0.8)] text-center space-y-5">
            <p className="text-base font-bold text-white font-farsi">
              در حال خروجی گرفتن
              <span className="inline-block w-8 text-start font-mono-num text-[#00E5FF]">
                {dots}
              </span>
            </p>

            <div className="w-full bg-[#2A2438] h-2.5 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-[#00E5FF] transition-[width] duration-300 ease-out shadow-[0_0_10px_rgba(0,229,255,0.55)]"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="text-xs font-mono-num text-[#64748B]">
              {Math.round(progress)}%
            </div>
          </div>
        </div>
      )}
    </>
  );
}
