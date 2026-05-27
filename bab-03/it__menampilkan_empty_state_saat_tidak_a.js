it('menampilkan empty state saat tidak ada defect', () => {
  render(<TabelDefect data={[]} />);
  expect(screen.getByText(/Tidak Ada Defect/)).toBeInTheDocument();
});
