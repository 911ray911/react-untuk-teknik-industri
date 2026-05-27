function TombolStart({ idMesin, onStart }) {
  return (
    <button
      className="btn-start"
      onClick={() => onStart(idMesin)}
    >
      Mulai Mesin
    </button>
  );
}
