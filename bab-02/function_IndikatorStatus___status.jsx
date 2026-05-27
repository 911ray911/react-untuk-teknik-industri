function IndikatorStatus({ status }) {
  if (status === 'aktif') {
    return <span className="led hijau" title="Beroperasi normal" />;
  } else if (status === 'idle') {
    return <span className="led kuning" title="Menunggu material" />;
  } else if (status === 'breakdown') {
    return <span className="led merah" title="Mesin berhenti" />;
  } else {
    return <span className="led abu" title="Status tidak diketahui" />;
  }
}
