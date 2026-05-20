import jsPDF from 'jspdf';

export function exportToPdf(subjects, getStats) {
  const doc = new jsPDF();
  const now = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  doc.setFillColor(99, 102, 241);
  doc.rect(0, 0, 210, 40, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('BunkMate', 14, 18);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Attendance Report', 14, 28);
  doc.text(`Generated: ${now}`, 140, 28);

  doc.setTextColor(30, 30, 40);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');

  const headers = ['Subject', 'Attended', 'Total', 'Missed', 'Percentage', 'Safe Bunks', 'Status'];
  const colW = [55, 22, 22, 22, 28, 26, 22];
  let y = 55;

  doc.setFillColor(243, 244, 246);
  doc.rect(14, y - 6, 182, 9, 'F');

  let x = 14;
  headers.forEach((h, i) => {
    doc.text(h, x, y);
    x += colW[i];
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);

  subjects.forEach((sub, idx) => {
    y += 12;
    if (y > 270) { doc.addPage(); y = 20; }

    if (idx % 2 === 0) {
      doc.setFillColor(249, 250, 251);
      doc.rect(14, y - 5, 182, 9, 'F');
    }

    const st = getStats(sub);
    const cols = [
      sub.name,
      String(sub.attended),
      String(sub.total),
      String(st.missed),
      `${st.pct.toFixed(1)}%`,
      String(st.safeToSkip),
      st.status.toUpperCase(),
    ];

    x = 14;
    cols.forEach((val, i) => {
      if (i === 6) {
        doc.setTextColor(
          st.status === 'safe' ? 34 : st.status === 'warning' ? 202 : 239,
          st.status === 'safe' ? 197 : st.status === 'warning' ? 138 : 68,
          st.status === 'safe' ? 94 : st.status === 'warning' ? 4 : 68,
        );
      } else {
        doc.setTextColor(30, 30, 40);
      }
      doc.text(val, x, y);
      x += colW[i];
    });
  });

  doc.setTextColor(150, 150, 150);
  doc.setFontSize(9);
  doc.text('BunkMate — Your Smart Attendance Tracker', 14, 285);

  doc.save(`BunkMate_Report_${now.replace(/ /g, '_')}.pdf`);
}
