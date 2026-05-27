import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

function exportToExcel(
  schedule, makespan, metadata) {

  const wb = XLSX.utils.book_new();

  const scheduleData = schedule.map(s=>({
    'Job ID': s.jobId,
    'Nama Job': s.jobName,
    'Mesin': s.machineId,
    'Mulai (menit)': s.startTime,
    'Selesai (menit)': s.endTime,
    'Durasi': s.endTime - s.startTime
  }));

  const ws = XLSX.utils.json_to_sheet(
    scheduleData);
  XLSX.utils.book_append_sheet(
    wb, ws, 'Jadwal');

  const summaryData = [{
    'Makespan': makespan,
    'Jumlah Job': schedule.length,
    'Utilisasi Rata-rata':
      (schedule.reduce((s,j)=>
        s+j.endTime-j.startTime,0)/makespan
        /schedule.length*100).toFixed(1)+'%',
    'Tanggal Generate':
      new Date().toLocaleString('id-ID')
  }];
  const ws2 = XLSX.utils.json_to_sheet(
    summaryData);
  XLSX.utils.book_append_sheet(
    wb, ws2, 'Ringkasan');

  const buf = XLSX.write(wb,
    {bookType:'xlsx', type:'array'});
  const blob = new Blob([buf],
    {type:'application/octet-stream'});
  saveAs(blob,
    `jadwal_${metadata.date}_${metadata.shift}.xlsx`);}
