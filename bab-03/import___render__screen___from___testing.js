import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';

// Mock useAPI untuk mengembalikan loading
vi.mock('../hooks/useAPI', () => ({
  default: () => ({
    data: null,
    loading: true,
    error: null,
    refetch: vi.fn(),
  }),
}));

describe('Dashboard', () => {
  it('menampilkan skeleton saat loading', () => {
    render(<Dashboard />);
    const skeletons = document.querySelectorAll('.skeleton');
    expect(skeletons.length).toBeGreaterThan(0);
  });
});
