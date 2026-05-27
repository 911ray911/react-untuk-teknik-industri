function BadgeStatus({ status }) {
  return (
    <span className={`badge ${status}`}>
      {status === 'aktif' ? 'Beroperasi' : 'Tidak Beroperasi'}
    </span>
  );
}
