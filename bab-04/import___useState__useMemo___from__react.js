import { useState, useMemo } from 'react';
import { useReactTable, getCoreRowModel,
  getSortedRowModel, getFilteredRowModel,
  getPaginationRowModel, flexRender }
  from '@tanstack/react-table';

function TabelInventori({ data, onEdit,
                          onDelete }) {
  const [filterGlobal, setFilterGlobal]
    = useState('');
  const [sorting, setSorting] = useState([]);

  const kolom = useMemo(() => [
    { accessorKey: 'kode', header: 'Kode' },
    { accessorKey: 'nama', header: 'Nama' },
    { accessorKey: 'kategori', header: 'Kategori' },
    { accessorKey: 'stok', header: 'Stok',
      cell: ({ getValue, row }) => {
        const stok = getValue();
        const rendah = stok <=
          row.original.stokMinimum;
        return (<span className={
          rendah?'stok-rendah':''}>
          {stok} {row.original.satuan}
          {rendah && ' [!]'}</span>);}},
    { accessorKey: 'lokasi', header: 'Lokasi' },
    { id: 'aksi', header: 'Aksi',
      cell: ({ row }) => (
        <div className="aksi-cell">
          <button onClick={()=>
            onEdit(row.original)}>Edit</button>
          <button onClick={()=>
            onDelete(row.original.id)}
            className="btn-hapus">Hapus</button>
        </div>),},
  ], [onEdit, onDelete]);

  const tabel = useReactTable({
    data, columns: kolom,
    state: { sorting,
      globalFilter: filterGlobal },
    onSortingChange: setSorting,
    onGlobalFilterChange: setFilterGlobal,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination:
      { pageSize: 10 } },});

  return (
    <div className="panel-tabel">
      <div className="tabel-toolbar">
        <input type="text" placeholder="Cari..."
          value={filterGlobal}
          onChange={e=>
            setFilterGlobal(e.target.value)}/>
        <span>{tabel.getFilteredRowModel()
          .rows.length} material</span>
      </div>
      <table className="tabel-inventori">
        <thead>{tabel.getHeaderGroups()
          .map(hg=>(<tr key={hg.id}>
          {hg.headers.map(h=>(
            <th key={h.id} onClick={h.column
              .getToggleSortingHandler()}>
              {flexRender(h.column.columnDef
                .header,h.getContext())}
              {h.column.getIsSorted()==='asc'
                &&' [/]'}
              {h.column.getIsSorted()==='desc'
                &&' [\\]'}
            </th>))}</tr>))}</thead>
        <tbody>{tabel.getRowModel().rows
          .map(row=>(<tr key={row.id}
            className={row.original.stok <=
              row.original.stokMinimum
              ?'baris-peringatan':''}>
            {row.getVisibleCells().map(cell=>(
              <td key={cell.id}>{flexRender(
                cell.column.columnDef.cell,
                cell.getContext())}</td>))}
          </tr>))}</tbody>
      </table>
      <div className="pagination">
        <button onClick={()=>tabel.previousPage()}
          disabled={!tabel.getCanPreviousPage()}>
          Sebelumnya</button>
        <span>Hal {tabel.getState().pagination
          .pageIndex+1}/{tabel.getPageCount()}
        </span>
        <button onClick={()=>tabel.nextPage()}
          disabled={!tabel.getCanNextPage()}>
          Selanjutnya</button>
      </div>
    </div>);}
