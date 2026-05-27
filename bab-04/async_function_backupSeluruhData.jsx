async function backupSeluruhData() {
  const res = await fetch('/api/material');
  const material = await res.json();

  const backup = {
    versi: '1.0',
    tanggal: new Date().toISOString(),
    jumlahMaterial: material.length,
    data: material,
  };

  const blob = new Blob(
    [JSON.stringify(backup, null, 2)],
    {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const tgl = new Date()
    .toISOString().split('T')[0];
  a.href = url;
  a.download = `backup-inventori-${tgl}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
