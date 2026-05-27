function CumulativeFlowDiagram({ riwayatKanban }) {
  const hari = Array.from({length:14}, (_,i)=>{
    const d = new Date();
    d.setDate(d.getDate()-(13-i));
    return d.toISOString().split('T')[0];
  });

  const dataCFD = hari.map(tgl => {
    const snapshot = riwayatKanban
      .find(r=>r.tanggal===tgl) || {
        backlog:0,todo:0,inProgress:0,
        review:0,done:0};
    return {
      tgl: tgl.slice(5),
      backlog: snapshot.backlog || 0,
      todo: (snapshot.todo||0)
        + (snapshot.backlog||0),
      inProgress: (snapshot.inProgress||0)
        + (snapshot.todo||0)
        + (snapshot.backlog||0),
      review: (snapshot.review||0)
        + (snapshot.inProgress||0)
        + (snapshot.todo||0)
        + (snapshot.backlog||0),
      done: (snapshot.done||0)
        + (snapshot.review||0)
        + (snapshot.inProgress||0)
        + (snapshot.todo||0)
        + (snapshot.backlog||0),
    };
  });

  const tinggiMaks = dataCFD.length > 0
    ? dataCFD[dataCFD.length-1].done : 100;

  return (
    <div className="cfd-container">
      <h3>Cumulative Flow Diagram (14 Hari)</h3>
      <div className="cfd-grafik"
        style={{height:200}}>
        {dataCFD.map((titik, idx) => (
          <div key={titik.tgl}
            className="cfd-titik"
            style={{left:`${(idx/13)*100}%`}}>
            <div className="cfd-done"
              style={{height:`${
                (titik.done/tinggiMaks)*100}%`}}/>
            <div className="cfd-review"
              style={{height:`${
                ((titik.review-titik.done)
                 /tinggiMaks)*100}%`}}/>
            <div className="cfd-progress"
              style={{height:`${
                ((titik.inProgress-titik.review)
                 /tinggiMaks)*100}%`}}/>
          </div>))}
      </div>
      <div className="cfd-legend">
        <span className="legend-done">Done</span>
        <span className="legend-review">Review</span>
        <span className="legend-progress">
          In Progress</span>
      </div>
    </div>);
}
