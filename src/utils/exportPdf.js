import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

/**
 * Captures the element with id="export-area" and saves it as a PDF.
 * The PDF includes a heading "ROI Analysis Report" and the current date.
 */
export async function exportToPdf() {
  const exportArea = document.getElementById('export-area');
  if (!exportArea) return;

  // Capture the DOM element as a canvas image
  const canvas = await html2canvas(exportArea, {
    scale: 2,           // higher resolution
    useCORS: true,
    backgroundColor: null,
  });

  const imgData = canvas.toDataURL('image/png');

  // A4 page dimensions in mm
  const PAGE_W = 210;
  const PAGE_H = 297;
  const MARGIN = 15;

  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  // --- Header ---
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  pdf.setFillColor(26, 26, 46); // --bg-sidebar color
  pdf.rect(0, 0, PAGE_W, 28, 'F');

  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(18);
  pdf.setFont('helvetica', 'bold');
  pdf.text('ROI Analysis Report', MARGIN, 13);

  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(160, 174, 192);
  pdf.text(`Generated on ${today}`, MARGIN, 22);

  // --- Screenshot of results area ---
  const contentY = 34; // start below header
  const availableW = PAGE_W - MARGIN * 2;
  const imgAspect = canvas.height / canvas.width;
  const imgH = availableW * imgAspect;

  // If the image is taller than the page, scale it down to fit
  const maxH = PAGE_H - contentY - MARGIN;
  const finalH = imgH > maxH ? maxH : imgH;
  const finalW = finalH / imgAspect;

  pdf.addImage(imgData, 'PNG', MARGIN, contentY, finalW, finalH);

  // --- Footer ---
  pdf.setFontSize(8);
  pdf.setTextColor(100, 100, 120);
  pdf.text('Business ROI Calculator', MARGIN, PAGE_H - 8);

  const dateStr = new Date().toISOString().slice(0, 10);
  pdf.save(`roi-report-${dateStr}.pdf`);
}
