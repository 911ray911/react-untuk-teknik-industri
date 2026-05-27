function statusOEE(nilai) {
  if (nilai >= 85) return 'ok';
  if (nilai >= 70) return 'warning';
  return 'bahaya';
}
function statusDefect(nilai) {
  if (nilai <= 2) return 'ok';
  if (nilai <= 5) return 'warning';
  return 'bahaya';
}
