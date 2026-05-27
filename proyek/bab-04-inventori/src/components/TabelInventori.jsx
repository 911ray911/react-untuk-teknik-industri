import { useState, useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
} from '@tanstack/react-table';

export default function TabelInventori({ data, onEdit, onDelete }) {
  const [globalFilter, setGlobalFilter] = useState('');
  const [sorting, setSorting] = useState([]);

  const columns = useMemo(
    () => [
      {
        header: 'Kode',
        accessorKey: 'code',
        cell: (info) => <strong>{info.getValue()}</strong>,
      },
      {
        header: 'Nama Material',
        accessorKey: 'name',
        cell: (info) => info.getValue(),
      },
      {
        header: 'Kategori',
        accessorKey: 'category',
      },
      {
        header: 'Stok',
        accessorKey: 'stock',
        cell: ({ row, getValue }) => {
          const isLow = row.original.stock <= row.original.minStock;
          return (
            <span className={isLow ? 'stock-warn' : 'stock-ok'}>
              {getValue()} {isLow && <span className="low-stock-badge">RENDAH</span>}
            </span>
          );
        },
      },
      {
        header: 'Min',
        accessorKey: 'minStock',
      },
      {
        header: 'Satuan',
        accessorKey: 'unit',
      },
      {
        header: 'Lokasi',
        accessorKey: 'location',
      },
      {
        header: 'Harga (Rp)',
        accessorKey: 'price',
        cell: (info) =>
          info.getValue() ? `Rp ${Number(info.getValue()).toLocaleString('id-ID')}` : '-',
      },
      {
        header: 'Supplier',
        accessorKey: 'supplier',
        cell: (info) => info.getValue() || '-',
      },
      {
        header: 'Aksi',
        id: 'actions',
        cell: ({ row }) => (
          <div className="actions-cell">
            <button
              className="btn btn-primary btn-sm"
              onClick={() => onEdit(row.original)}
            >
              ✏️ Edit
            </button>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => {
                if (window.confirm(`Hapus "${row.original.name}"?`)) {
                  onDelete(row.original.id);
                }
              }}
            >
              🗑 Hapus
            </button>
          </div>
        ),
      },
    ],
    [onEdit, onDelete]
  );

  const table = useReactTable({
    data,
    columns,
    state: { globalFilter, sorting },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: { pageSize: 10 },
    },
  });

  return (
    <div>
      {/* Search */}
      <div className="top-bar">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Cari material (kode, nama, kategori, supplier)..."
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
          />
        </div>
        <span className="btn btn-ghost" style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>
          {table.getFilteredRowModel().rows.length} material ditemukan
        </span>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table>
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className={header.column.getIsSorted() ? 'sorted' : ''}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    <span className="sort-icon">
                      {header.column.getIsSorted() === 'asc'
                        ? ' ▲'
                        : header.column.getIsSorted() === 'desc'
                          ? ' ▼'
                          : ' ⇅'}
                    </span>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} style={{ textAlign: 'center', padding: '3rem', color: 'var(--gray-400)' }}>
                  📭 Tidak ada data material ditemukan
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className={row.original.stock <= row.original.minStock ? 'low-stock' : ''}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="pagination">
          <div className="page-size">
            Tampilkan
            <select
              value={table.getState().pagination.pageSize}
              onChange={(e) => table.setPageSize(Number(e.target.value))}
            >
              {[5, 10, 20, 50].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            per halaman
          </div>
          <div>
            Halaman {table.getState().pagination.pageIndex + 1} dari{' '}
            {table.getPageCount() || 1}
          </div>
          <div className="pagination-buttons">
            <button
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
            >
              ⏮
            </button>
            <button
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              ◀
            </button>
            {Array.from({ length: Math.min(table.getPageCount(), 5) }, (_, i) => {
              const current = table.getState().pagination.pageIndex;
              const total = table.getPageCount();
              let pageIndex;
              if (total <= 5) {
                pageIndex = i;
              } else if (current < 3) {
                pageIndex = i;
              } else if (current > total - 3) {
                pageIndex = total - 5 + i;
              } else {
                pageIndex = current - 2 + i;
              }
              return (
                <button
                  key={pageIndex}
                  className={current === pageIndex ? 'active' : ''}
                  onClick={() => table.setPageIndex(pageIndex)}
                >
                  {pageIndex + 1}
                </button>
              );
            })}
            <button
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              ▶
            </button>
            <button
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
            >
              ⏭
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
