import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

function exportToPDF(schedule, makespan) {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  doc.setFontSize(16);
  doc.text('Laporan Hasil Optimasi Penjadwalan',
    14, 20);

  doc.setFontSize(11);
  doc.text(`Makespan: ${makespan} menit`, 14, 30);
  doc.text(`Jumlah Job: ${schedule.length}`, 14, 37);
  doc.text(`Tanggal: ${
    new Date().toLocaleDateString('id-ID')}`,
    14, 44);

  autoTable(doc, {
    startY: 52,
    head: [['Job ID','Nama','Mesin',
            'Mulai','Selesai','Durasi']],
    body: schedule.map(s=>[
      s.jobId, s.jobName, s.machineId,
      s.startTime, s.endTime,
      s.endTime - s.startTime
    ]),
    styles: { fontSize: 9 },
    headStyles: {
      fillColor: [59, 130, 246],
      textColor: 255
    },
    alternateRowStyles: {
      fillColor: [243, 244, 246]
    }
  });

  doc.save(`laporan_jadwal_${
    new Date().toISOString().slice(0,10)}.pdf`);}
