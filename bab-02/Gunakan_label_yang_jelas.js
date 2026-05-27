// Gunakan label yang jelas
console.log('[MonitorMesin] Data diterima:', dataMesin);

// Group untuk data berulang
console.group('Status Mesin Shift Pagi');
dataMesin.forEach(m => console.log(m.nama, m.status));
console.groupEnd();

// Table untuk array objek
console.table(dataMesin);

// Time untuk mengukur performa
console.time('fetchData');
await fetchData();
console.timeEnd('fetchData');
