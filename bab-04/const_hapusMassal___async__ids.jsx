const hapusMassal = async (ids) => {
  const res = await fetch(`${API}/batch`,
    {method:'DELETE',
     headers:{'Content-Type':'application/json'},
     body:JSON.stringify({ids})});
  if(!res.ok) throw new Error('Gagal hapus massal');
  await fetchData();
};

const updateMassal = async (ids, perubahan) => {
  const res = await fetch(`${API}/batch`,
    {method:'PATCH',
     headers:{'Content-Type':'application/json'},
     body:JSON.stringify({ids, perubahan})});
  if(!res.ok) throw new Error('Gagal update massal');
  await fetchData();
};
