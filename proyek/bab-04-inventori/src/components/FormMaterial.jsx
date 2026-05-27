import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

const CATEGORIES = [
  'Bahan Baku',
  'Komponen',
  'Bahan Pembantu',
  'Pengemas',
  'Peralatan',
  'Elektronik',
];

const UNITS = ['pcs', 'kg', 'liter', 'meter', 'roll', 'set', 'lembar', 'dus'];

export default function FormMaterial({ isOpen, onClose, onSubmit, initialData }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      code: '',
      name: '',
      category: 'Bahan Baku',
      stock: 0,
      minStock: 0,
      unit: 'pcs',
      location: '',
      price: 0,
      supplier: '',
    },
  });

  const isEdit = !!initialData;

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    } else {
      reset({
        code: '',
        name: '',
        category: 'Bahan Baku',
        stock: 0,
        minStock: 0,
        unit: 'pcs',
        location: '',
        price: 0,
        supplier: '',
      });
    }
  }, [initialData, reset, isOpen]);

  if (!isOpen) return null;

  const onSubmitForm = async (data) => {
    await onSubmit({ ...data, stock: Number(data.stock), minStock: Number(data.minStock), price: Number(data.price) });
    reset();
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2>{isEdit ? '✏️ Edit Material' : '➕ Tambah Material Baru'}</h2>
          <button className="modal-close" onClick={onClose}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmitForm)}>
          <div className="modal-body">
            <div className="form-row">
              <div className="form-group">
                <label>Kode Material *</label>
                <input
                  className={errors.code ? 'input-error' : ''}
                  placeholder="MTR-001"
                  {...register('code', { required: 'Kode material wajib diisi' })}
                />
                {errors.code && <p className="form-error">{errors.code.message}</p>}
              </div>

              <div className="form-group">
                <label>Nama Material *</label>
                <input
                  className={errors.name ? 'input-error' : ''}
                  placeholder="Plat Baja 5mm"
                  {...register('name', { required: 'Nama material wajib diisi' })}
                />
                {errors.name && <p className="form-error">{errors.name.message}</p>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Kategori *</label>
                <select {...register('category', { required: true })}>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Satuan *</label>
                <select {...register('unit', { required: true })}>
                  {UNITS.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Stok Saat Ini *</label>
                <input
                  type="number"
                  min="0"
                  className={errors.stock ? 'input-error' : ''}
                  {...register('stock', {
                    required: 'Stok wajib diisi',
                    min: { value: 0, message: 'Stok tidak boleh negatif' },
                    valueAsNumber: true,
                  })}
                />
                {errors.stock && <p className="form-error">{errors.stock.message}</p>}
              </div>

              <div className="form-group">
                <label>Stok Minimum *</label>
                <input
                  type="number"
                  min="0"
                  className={errors.minStock ? 'input-error' : ''}
                  {...register('minStock', {
                    required: 'Stok minimum wajib diisi',
                    min: { value: 0, message: 'Stok minimum tidak boleh negatif' },
                    valueAsNumber: true,
                  })}
                />
                {errors.minStock && <p className="form-error">{errors.minStock.message}</p>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Lokasi Penyimpanan</label>
                <input
                  placeholder="Rak A-3"
                  {...register('location')}
                />
              </div>

              <div className="form-group">
                <label>Harga Satuan (Rp)</label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  placeholder="50000"
                  {...register('price', { valueAsNumber: true })}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Supplier / Pemasok</label>
              <input
                placeholder="PT Sumber Baja Makmur"
                {...register('supplier')}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btn btn-success" disabled={isSubmitting}>
              {isSubmitting ? 'Menyimpan...' : isEdit ? '💾 Simpan Perubahan' : '➕ Simpan Material'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
