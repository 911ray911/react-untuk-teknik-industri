const [selectedIds, setSelectedIds]
  = useState(new Set());

const kolomDenganCheckbox = useMemo(() => [
  { id: 'pilih',
    header: ({ table }) => (
      <input type="checkbox"
        checked={table.getIsAllRowsSelected()}
        onChange={table.getToggleAllRowsSelectedHandler()}
      />),
    cell: ({ row }) => (
      <input type="checkbox"
        checked={row.getIsSelected()}
        onChange={row.getToggleSelectedHandler()}
      />),
  },
  ...kolom,
], [kolom]);
