import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import toast from 'react-hot-toast';

export async function exportOrgChartAsPNG(selector = '.react-flow__viewport', filename = 'xpool-org-chart.png') {
  const el = document.querySelector(selector) || document.querySelector('.react-flow');
  if (!el) {
    toast.error('Could not locate canvas element for export.');
    return;
  }

  const toastId = toast.loading('Generating high-resolution PNG image...');
  try {
    const dataUrl = await toPng(el, {
      backgroundColor: '#FFFFFF',
      quality: 0.95,
      pixelRatio: 2,
      filter: (node) => {
        // Exclude UI controls, buttons, and minimap
        if (node?.classList?.contains('react-flow__minimap')) return false;
        if (node?.classList?.contains('react-flow__controls')) return false;
        if (node?.classList?.contains('nodrag')) return false;
        return true;
      },
    });

    const a = document.createElement('a');
    a.setAttribute('download', filename);
    a.setAttribute('href', dataUrl);
    document.body.appendChild(a);
    a.click();
    a.remove();

    toast.success('Organization chart exported as PNG!', { id: toastId });
  } catch (err) {
    console.error('PNG export failed:', err);
    toast.error('Failed to export PNG: ' + err.message, { id: toastId });
  }
}

export async function exportOrgChartAsPDF(selector = '.react-flow__viewport', filename = 'xpool-org-chart.pdf') {
  const el = document.querySelector(selector) || document.querySelector('.react-flow');
  if (!el) {
    toast.error('Could not locate canvas element for PDF generation.');
    return;
  }

  const toastId = toast.loading('Generating enterprise PDF report...');
  try {
    const dataUrl = await toPng(el, {
      backgroundColor: '#FFFFFF',
      quality: 0.95,
      pixelRatio: 2,
      filter: (node) => {
        if (node?.classList?.contains('react-flow__minimap')) return false;
        if (node?.classList?.contains('react-flow__controls')) return false;
        return true;
      },
    });

    // Create landscape PDF
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a3',
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    // Top Xpool Header
    pdf.setFillColor(255, 196, 0); // Golden Yellow
    pdf.rect(0, 0, pageWidth, 18, 'F');

    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(17, 17, 17); // Black
    pdf.setFontSize(16);
    pdf.text('XPOOL TECHNOLOGY PVT. LTD. — ORGANIZATIONAL HIERARCHY', 14, 12);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(10);
    pdf.setTextColor(60, 60, 60);
    const dateStr = `Generated on: ${new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })}`;
    pdf.text(dateStr, pageWidth - 80, 12);

    // Embed chart image fitting canvas nicely
    const margin = 15;
    const imgX = margin;
    const imgY = 26;
    const maxImgWidth = pageWidth - margin * 2;
    const maxImgHeight = pageHeight - imgY - margin;

    pdf.addImage(dataUrl, 'PNG', imgX, imgY, maxImgWidth, maxImgHeight, undefined, 'FAST');

    pdf.save(filename);
    toast.success('Organization chart exported as PDF!', { id: toastId });
  } catch (err) {
    console.error('PDF export failed:', err);
    toast.error('Failed to export PDF: ' + err.message, { id: toastId });
  }
}

export function exportHierarchyAsJSON(data, filename = 'xpool-organization-hierarchy.json') {
  const payload = {
    organization: 'XPOOL Technology Pvt. Ltd.',
    exported_at: new Date().toISOString(),
    version: '1.0.0',
    departments: data.departments || [],
    roles: data.roles || [],
    employees: data.employees || [],
  };

  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(payload, null, 2));
  const a = document.createElement('a');
  a.setAttribute('href', dataStr);
  a.setAttribute('download', filename);
  document.body.appendChild(a);
  a.click();
  a.remove();

  toast.success('Hierarchy data exported as JSON!');
}

export function printOrgChart() {
  window.print();
}
