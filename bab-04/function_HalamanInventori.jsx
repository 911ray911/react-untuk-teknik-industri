function HalamanInventori() {
  const { data, loading, error, tambahMaterial,
    perbaruiMaterial, hapusMaterial,
    hapusMassal, updateMassal, fetchData }
    = useInventori();
  const [formTerbuka, setFormTerbuka]
    = useState(false);
  const [editMaterial, setEditMaterial]
    = useState(null);
  const [modeAktif, setModeAktif]
    = useState('tabel');

  const handleSubmit = async (formData) => {
    if (editMaterial) {
      await perbaruiMaterial(
        editMaterial.id, formData);
    } else {
      await tambahMaterial(formData);
    }
    setFormTerbuka(false);
    setEditMaterial(null);
  };

  if (loading) return <div>Memuat...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="halaman-inventori">
      <LoncengNotifikasi />
      <div className="tab-bar">
        <button onClick={()=>setModeAktif('tabel')}
          className={modeAktif==='tabel'
            ?'aktif':''}>Tabel</button>
        <button onClick={()=>
          setModeAktif('dashboard')}
          className={modeAktif==='dashboard'
            ?'aktif':''}>Dashboard</button>
        <button onClick={()=>
          setModeAktif('impor')}
          className={modeAktif==='impor'
            ?'aktif':''}>Impor</button>
      </div>

      <div className="toolbar-atas">
        <button onClick={()=>{
          setEditMaterial(null);
          setFormTerbuka(true);
        }}>+ Tambah Material</button>
        <button onClick={
          ()=>eksporKeExcel(data,'inventori')}>
          Ekspor Excel</button>
        <button onClick={
          ()=>eksporKeCSV(data,'inventori')}>
          Ekspor CSV</button>
        <button onClick={backupSeluruhData}>
          Backup</button>
      </div>

      {modeAktif === 'dashboard' && (
        <DashboardInventori data={data} />)}

      {modeAktif === 'tabel' && (
        <TabelInventori data={data}
          onEdit={(m)=>{setEditMaterial(m);
            setFormTerbuka(true);}}
          onDelete={hapusMaterial} />)}

      {modeAktif === 'impor' && (
        <KomponenImpor onImport={
          async (items) => {
            for (const item of items) {
              await tambahMaterial(item);
            }
            setModeAktif('tabel');
          }} />)}

      {modeAktif !== 'impor' && (
        <PanelRestore />)}

      {formTerbuka && (
        <div className="overlay-form">
          <FormMaterial
            material={editMaterial}
            onSubmit={handleSubmit}
            onBatal={()=>{
              setFormTerbuka(false);
              setEditMaterial(null);
            }} />
        </div>)}
    </div>);
}
