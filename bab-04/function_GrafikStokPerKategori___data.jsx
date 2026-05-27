function GrafikStokPerKategori({ data }) {
  const agregat = useMemo(() => {
    const map = {};
    data.forEach(m => {
      if (!map[m.kategori])
        map[m.kategori] = { total:0, count:0 };
      map[m.kategori].total += m.stok;
      map[m.kategori].count += 1;
    });
    return Object.entries(map).map(
      ([kat,val]) => ({
        kategori: kat,
        totalStok: val.total,
        rataStok: Math.round(
          val.total / val.count),
        jumlah: val.count,
      }));
  }, [data]);

  const maks = Math.max(
    ...agregat.map(a=>a.totalStok));

  return (
    <div className="grafik-batang">
      <h3>Total Stok per Kategori</h3>
      {agregat.map(item => (
        <div key={item.kategori}
          className="baris-grafik">
          <span className="label-grafik">
            {item.kategori} ({item.jumlah})</span>
          <div className="batang-container">
            <div className="batang"
              style={{width:`${
                (item.totalStok/maks)*100}%`}}>
              <span>{item.totalStok}</span>
            </div>
          </div>
        </div>))}
    </div>);
}
