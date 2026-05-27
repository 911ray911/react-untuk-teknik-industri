const perbaruiDenganVersi = async (id, dataBaru) => {
  const res = await fetch(`${API}/${id}`,
    {method:'PUT',
     headers:{'Content-Type':'application/json'},
     body:JSON.stringify({
       ...dataBaru,
       versi: dataBaru.versi })});

  if (res.status === 409) {
    const serverData = await res.json();
    setError('Data sudah diubah oleh pengguna '
      + 'lain. Muat ulang untuk melihat '
      + 'versi terbaru.');
    return { konflik: true,
      dataServer: serverData };
  }
  await fetchData();
  return { konflik: false };
};
