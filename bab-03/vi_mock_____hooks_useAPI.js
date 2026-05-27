vi.mock('../hooks/useAPI', () => ({
  default: () => ({
    data: null,
    loading: false,
    error: 'Network Error',
    refetch: vi.fn(),
  }),
}));

it('menampilkan pesan error saat API gagal', () => {
  render(<Dashboard />);
  expect(screen.getByText(/Tidak Dapat Dimuat/)).toBeInTheDocument();
  expect(screen.getByText('Coba Lagi')).toBeInTheDocument();
});
