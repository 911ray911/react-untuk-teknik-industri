function useIntegrasiInventori(kolom, API_INVENTORI) {
  const kartuDoneSebelumnya = useRef([]);

  useEffect(() => {
    const kartuDoneSekarang
      = kolom.done?.kartu || [];
    const kartuBaruDone = kartuDoneSekarang
      .filter(kd => !kartuDoneSebelumnya
        .current.find(
          kp => kp.id === kd.id));

    if (kartuBaruDone.length === 0) {
      kartuDoneSebelumnya.current
        = kartuDoneSekarang;
      return;
    }

    const kurangiStokBatch = async () => {
      for (const kartu of kartuBaruDone) {
        if (!kartu.bom) continue;
        for (const item of kartu.bom) {
          await fetch(`${API_INVENTORI}/${
            item.materialId}/kurangi`,
            {method:'POST',
             headers:{'Content-Type':
               'application/json'},
             body:JSON.stringify({
               jumlah: item.jumlah,
               keterangan: `Kanban: ${
                 kartu.judul}`,
             })});
        }
      }
    };

    kurangiStokBatch();
    kartuDoneSebelumnya.current
      = kartuDoneSekarang;
  }, [kolom.done?.kartu, API_INVENTORI]);
}
