import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export interface ExportProgressCallback {
  (current: number, total: number, message: string): void;
}

/**
 * Legacy browser-side fallback. Prefer Chromium export via `/api/export-pdf`.
 */
export async function exportDeckToPDF(
  slideElements: HTMLElement[],
  onProgress?: ExportProgressCallback
): Promise<void> {
  if (!slideElements || slideElements.length === 0) {
    throw new Error('No slide elements found to export.');
  }

  const total = slideElements.length;
  const pdfWidth = 297;
  const pdfHeight = (297 * 9) / 16;

  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: [pdfWidth, pdfHeight],
    compress: true,
  });

  for (let i = 0; i < total; i++) {
    const el = slideElements[i];
    if (onProgress) {
      onProgress(i + 1, total, `در حال رندر اسلاید ${i + 1} از ${total}...`);
    }

    const canvas = await html2canvas(el, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#000000',
      logging: false,
      windowWidth: 1920,
      windowHeight: 1080,
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.95);

    if (i > 0) {
      pdf.addPage([pdfWidth, pdfHeight], 'landscape');
    }

    pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
  }

  if (onProgress) {
    onProgress(total, total, 'در حال ساخت فایل PDF...');
  }

  pdf.save('ARVICA_Presentation.pdf');
}
