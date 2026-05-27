import * as XLSX from 'xlsx';

function eksporKeExcel(data, namaFile) {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Inventori');
  XLSX.writeFile(wb, `${namaFile}.xlsx`);
}

function eksporKeCSV(data, namaFile) {
  const header = Object.keys(data[0]).join(',');
  const rows = data.map(row =>
    Object.values(row).map(v =>
      typeof v==='string'&&v.includes(',')
        ?`"${v}"`:v).join(','));
  const csv = [header, ...rows].join('\n');
  const blob = new Blob([csv],
    {type:'text/csv'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href=url; a.download=`${namaFile}.csv`;
  a.click(); URL.revokeObjectURL(url);
}
