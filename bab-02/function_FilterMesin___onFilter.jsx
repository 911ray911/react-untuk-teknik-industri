function FilterMesin({ onFilter }) {
  return (
    <input
      type="text"
      placeholder="Cari mesin..."
      onChange={(e) => onFilter(e.target.value)}
    />
  );
}
