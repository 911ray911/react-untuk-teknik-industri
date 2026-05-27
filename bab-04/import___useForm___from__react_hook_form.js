import { useForm } from 'react-hook-form';

function FormMaterial({ material, onSubmit,
                        onBatal }) {
  const { register, handleSubmit,
    formState: { errors, isSubmitting } }
    = useForm({ defaultValues: material || {
      kode:'',nama:'',kategori:'',stok:0,
      stokMinimum:0,satuan:'',lokasi:'',
      hargaSatuan:0,supplier:'' }});

  return (
    <form onSubmit={handleSubmit(onSubmit)}
          className="form-material">
      <h3>{material?'Edit':'Tambah'} Material</h3>
      <div className="form-row">
        <label>Kode Material
          <input {...register('kode',{required:'Wajib',
            pattern:{value:/^[A-Z]{3}-\d{3}$/,
              message:'Format: MTR-001'}})} />
          {errors.kode&&<span className="error">
            {errors.kode.message}</span>}
        </label>
        <label>Nama Material
          <input {...register('nama',{required:'Wajib',
            minLength:{value:3,message:'Min 3'}})}/>
        </label>
      </div>
      <div className="form-row">
        <label>Stok <input type="number"
          {...register('stok',{required:'Wajib',
            min:{value:0,message:'>=0'}})} /></label>
        <label>Stok Minimum <input type="number"
          {...register('stokMinimum',{min:{value:0,
            message:'>=0'}})} /></label>
        <label>Satuan <input {...register('satuan',
          {required:'Wajib'})} /></label>
      </div>
      <div className="form-row">
        <label>Kategori <select {...register('kategori')}>
          <option value="">Pilih...</option>
          <option>Logam</option><option>Plastik</option>
          <option>Elektronik</option><option>Kimia</option>
          <option>Kemasan</option></select></label>
        <label>Lokasi Rak
          <input {...register('lokasi')} /></label>
      </div>
      <div className="form-row">
        <label>Harga Satuan (Rp) <input type="number"
          {...register('hargaSatuan')} /></label>
        <label>Supplier
          <input {...register('supplier')} /></label>
      </div>
      <div className="form-actions">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting?'Menyimpan...':'Simpan'}</button>
        <button type="button" onClick={onBatal}>
          Batal</button>
      </div>
    </form>);}
