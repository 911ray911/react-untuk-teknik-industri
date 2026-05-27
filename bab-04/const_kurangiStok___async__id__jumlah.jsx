const kurangiStok = async (id, jumlah) => {
  const dataSebelumnya = [...data];
  setData(prev => prev.map(m =>
    m.id === id
      ? {...m, stok: m.stok - jumlah}
      : m));

  try {
    const res = await fetch(
      `${API}/${id}/kurangi`,
      {method:'POST',
       headers:{'Content-Type':'application/json'},
       body:JSON.stringify({jumlah})});
    if (!res.ok) throw new Error('Gagal');
  } catch (err) {
    setData(dataSebelumnya);
    setError('Gagal mengurangi stok. '
      + 'Silakan coba lagi.');
  }
};
