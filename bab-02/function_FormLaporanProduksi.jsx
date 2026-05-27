function FormLaporanProduksi() {
  const [form, setForm] = useState({
    mesin: '',
    shift: 'pagi',
    unitBaik: 0,
    unitCacat: 0,
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const defectRate = (form.unitCacat /
      (form.unitBaik + form.unitCacat)) * 100;
    console.log('Laporan:', { ...form, defectRate });
  }

  return (
    <form onSubmit={handleSubmit}>
      <select name="mesin" value={form.mesin}
              onChange={handleChange}>
        <option value="">Pilih Mesin</option>
        <option value="CNC-01">CNC-01</option>
        <option value="CNC-02">CNC-02</option>
      </select>

      <select name="shift" value={form.shift}
              onChange={handleChange}>
        <option value="pagi">Pagi</option>
        <option value="siang">Siang</option>
        <option value="malam">Malam</option>
      </select>

      <input type="number" name="unitBaik"
        value={form.unitBaik} onChange={handleChange} />

      <input type="number" name="unitCacat"
        value={form.unitCacat} onChange={handleChange} />

      <button type="submit">Simpan Laporan</button>
    </form>
  );
}
