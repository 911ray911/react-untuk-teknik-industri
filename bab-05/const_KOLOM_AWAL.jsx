const KOLOM_AWAL = {
  backlog: { id:'backlog', judul:'Backlog',
    kartu: [
      {id:'k1',judul:'Setup CNC-03',
       prioritas:'tinggi'},
      {id:'k2',judul:'Kalibrasi sensor',
       prioritas:'sedang'}]},
  todo: { id:'todo', judul:'To Do',
    kartu: [{id:'k3',judul:'Inspeksi konveyor',
      prioritas:'tinggi'}]},
  inProgress:{id:'inProgress',
    judul:'In Progress', kartu:[]},
  review:{id:'review',judul:'Review',kartu:[]},
  done:{id:'done',judul:'Done',kartu:[]}};
