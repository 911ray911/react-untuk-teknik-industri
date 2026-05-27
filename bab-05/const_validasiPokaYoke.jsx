const validasiPokaYoke = {
  kode: {
    required: 'Kode material wajib diisi',
    pattern: { value: /^[A-Z]{3}-\d{3}$/,
      message: 'Format harus MTR-001' },
    validate: {
      tidakDuplikat: async (value) => {
        const res = await fetch(
          `/api/material/check-kode?kode=${
            encodeURIComponent(value)}`);
        const { tersedia } = await res.json();
        return tersedia
          || 'Kode sudah digunakan';
      },
      bukanKodeTerlarang: (value) => {
        const terlarang = ['XXX-000',
          'TST-999', 'ABC-123'];
        return !terlarang.includes(value)
          || 'Kode ini dicadangkan untuk sistem';
      },
    },
  },

  stok: {
    required: 'Stok wajib diisi',
    min: { value: 0, message: 'Stok tidak '
      + 'boleh negatif' },
    validate: {
      masukAkal: (value, formValues) => {
        if (value > 999999)
          return 'Stok melebihi batas '
            + 'maksimum (999.999)';
        return true;
      },
      konsistenDenganMinimum: (value,
        formValues) => {
        if (formValues.stokMinimum
          && value < formValues.stokMinimum) {
          return 'Stok lebih kecil dari '
            + 'stok minimum. Yakin?';
        }
        return true;
      },
    },
  },

  stokMinimum: {
    min: { value: 0, message: 'Tidak boleh '
      + 'negatif' },
    validate: {
      lebihKecilDariStok: (value,
        formValues) => {
        if (value > formValues.stok) {
          return 'Stok minimum tidak boleh '
            + 'lebih besar dari stok saat ini';
        }
        return true;
      },
    },
  },

  hargaSatuan: {
    min: { value: 0, message: 'Harga tidak '
      + 'boleh negatif' },
    validate: {
      tidakNolUntukMaterialAktif: (value,
        formValues) => {
        if (formValues.stok > 0
          && (!value || value === 0)) {
          return 'Material dengan stok harus '
            + 'memiliki harga satuan';
        }
        return true;
      },
    },
  },
};
