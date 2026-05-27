// ES6 features yang sering dipakai di React:

// Arrow function
const hitungOEE = (availability, performance, quality) =>
  availability * performance * quality;

// Template literal
const label = `Mesin ${nama} berstatus ${status}`;

// Destructuring
const { nama, suhu, utilisasi } = dataMesin;

// Spread operator
const dataBaru = { ...dataLama, status: 'maintenance' };

// Array methods
const mesinAktif = dataMesin.filter(m => m.status === 'aktif');
const namaMesin = dataMesin.map(m => m.nama);
