import { jsPDF } from 'jspdf';
import {
  ABOUT_PARAGRAPHS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  SKILLS,
} from '../data/portfolioData';

export function downloadCvPdf(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2;
  let y = 18;

  const navy: [number, number, number] = [15, 33, 62];
  const gold: [number, number, number] = [182, 141, 64];
  const slate900: [number, number, number] = [15, 23, 42];
  const slate600: [number, number, number] = [71, 85, 105];
  const slate200: [number, number, number] = [226, 232, 240];

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - 16) {
      doc.addPage();
      y = 18;
    }
  };

  // Header Band
  doc.setFillColor(...navy);
  doc.rect(0, 0, pageWidth, 38, 'F');

  doc.setFillColor(...gold);
  doc.rect(0, 38, pageWidth, 1.2, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text(PROFILE.name, marginX, 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(225, 232, 244);
  doc.text(PROFILE.title, marginX, 23);

  doc.setFontSize(9);
  doc.setTextColor(201, 163, 85);
  doc.text(
    `${PROFILE.email}   |   ${PROFILE.phone}   |   ${PROFILE.location}`,
    marginX,
    31
  );

  y = 48;

  const drawSectionHeader = (title: string) => {
    ensureSpace(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...navy);
    doc.text(title.toUpperCase(), marginX, y);
    y += 2;
    doc.setDrawColor(...gold);
    doc.setLineWidth(0.5);
    doc.line(marginX, y, marginX + 24, y);
    doc.setDrawColor(...slate200);
    doc.setLineWidth(0.2);
    doc.line(marginX + 24, y, pageWidth - marginX, y);
    y += 6;
  };

  // Professional Summary
  drawSectionHeader('Professional Summary');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...slate600);
  const summaryText = `${PROFILE.intro} ${ABOUT_PARAGRAPHS[1]}`;
  const summaryLines = doc.splitTextToSize(summaryText, contentWidth);
  doc.text(summaryLines, marginX, y);
  y += summaryLines.length * 4.4 + 6;

  // Work Experience
  drawSectionHeader('Work Experience');
  for (const exp of EXPERIENCES) {
    ensureSpace(26);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...slate900);
    doc.text(exp.role, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...gold);
    const periodWidth = doc.getTextWidth(exp.period);
    doc.text(exp.period, pageWidth - marginX - periodWidth, y);

    y += 4.6;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...navy);
    doc.text(`${exp.organization} — ${exp.location}`, marginX, y);
    y += 5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...slate600);
    for (const item of exp.responsibilities) {
      const bulletLines = doc.splitTextToSize(item, contentWidth - 5);
      ensureSpace(bulletLines.length * 4.1 + 1.5);
      doc.text('•', marginX + 1, y);
      doc.text(bulletLines, marginX + 5, y);
      y += bulletLines.length * 4.1 + 1.2;
    }
    y += 3.5;
  }

  // Core Competencies
  drawSectionHeader('Skills & Expertise');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...slate600);
  const colWidth = (contentWidth - 6) / 2;
  const half = Math.ceil(SKILLS.length / 2);
  const leftSkills = SKILLS.slice(0, half);
  const rightSkills = SKILLS.slice(half);
  const rows = Math.max(leftSkills.length, rightSkills.length);

  ensureSpace(rows * 5 + 6);
  for (let i = 0; i < rows; i++) {
    const left = leftSkills[i];
    const right = rightSkills[i];
    if (left) {
      doc.text(`•  ${left.title}`, marginX, y);
    }
    if (right) {
      doc.text(`•  ${right.title}`, marginX + colWidth + 6, y);
    }
    y += 5;
  }
  y += 5;

  // Education
  drawSectionHeader('Academic Qualifications');
  for (const edu of EDUCATION) {
    ensureSpace(12);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.8);
    doc.setTextColor(...slate900);
    doc.text(`${edu.degree} — ${edu.fullTitle}`, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...gold);
    const yrWidth = doc.getTextWidth(edu.statusOrYear);
    doc.text(edu.statusOrYear, pageWidth - marginX - yrWidth, y);

    y += 4.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...slate600);
    doc.text(edu.institution, marginX, y);
    y += 6;
  }

  // Footer
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text(
    `Curriculum Vitae · ${PROFILE.name} · ${PROFILE.location}`,
    marginX,
    pageHeight - 8
  );

  doc.save('Rokeya_Akter_Tripti_CV.pdf');
}
