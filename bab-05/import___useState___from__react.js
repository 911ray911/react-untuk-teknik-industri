import { useState } from 'react';
import { DndContext, closestCorners,
  PointerSensor, useSensor, useSensors }
  from '@dnd-kit/core';

function PapanKanban() {
  const [kolom, setKolom] = useState(KOLOM_AWAL);
  const sensors = useSensors(useSensor(
    PointerSensor, { activationConstraint:
      { distance: 5 } }));

  function handleDragEnd(event) {
    const { active, over } = event;
    if (!over) return;
    let kartuDipindahkan = null;
    const kolomBaru = {};
    for (const [key, kol] of
         Object.entries(kolom)) {
      const d = kol.kartu.find(
        k => k.id === active.id);
      if (d) {
        kartuDipindahkan = d;
        kolomBaru[key] = { ...kol,
          kartu: kol.kartu.filter(
            k => k.id !== active.id) };
      } else { kolomBaru[key]={...kol}; }
    }
    if (!kartuDipindahkan) return;
    kolomBaru[over.id] = { ...kolomBaru[over.id],
      kartu: [...kolomBaru[over.id].kartu,
              kartuDipindahkan] };
    setKolom(kolomBaru);
  }

  return (
    <div className="papan-kanban">
      <h2>Kanban -- Sel Produksi A</h2>
      <DndContext sensors={sensors}
        collisionDetection={closestCorners}
        onDragEnd={handleDragEnd}>
        <div className="kolom-kolom">
          {Object.values(kolom).map(kol =>
            <KolomKanban key={kol.id}
                         kolom={kol} />)}
        </div>
      </DndContext>
    </div>);}
