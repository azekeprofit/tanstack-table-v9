import { createColumnHelper, FlexRender, rowPaginationFeature, rowSelectionFeature, tableFeatures, useTable, type CellContext, type RowData, type TableFeatures } from "@tanstack/react-table"
import type { CSSProperties } from "react"
import type { Person } from "./App"

const features = tableFeatures({ rowPaginationFeature, rowSelectionFeature }) // or tableFeatures({ rowSortingFeature, ... })
const columnHelper = createColumnHelper<typeof features, Person>()

export function OfText<F extends TableFeatures, D extends RowData>({ cell }: CellContext<F, D, string>) {
  return <span>text: {cell.getValue()}</span>
}

export function OfNumber<F extends TableFeatures, D extends RowData>({ cell }: CellContext<F, D, number>) {
  return <span>number: {cell.getValue()}</span>
}

type CellRenderer<F extends TableFeatures, D extends RowData, T> = (p: CellContext<F, D, T>) => React.ReactNode;

export function Field<F extends TableFeatures, D extends RowData, T>(field: CellRenderer<F, D, T>): CellRenderer<F, D, T> {
  return field
}

export function Wrap<F extends TableFeatures, D extends RowData, T>(field: CellRenderer<F, D, T>, style: CSSProperties) {
  return (p: CellContext<F, D, T>) => <div style={style}>{field(p)}</div>
}

const columns = columnHelper.columns([
  {
    accessorKey: 'firstName',
    header: 'First name',
    cell: Field(OfText)
  },
  {
    accessorKey: 'lastName',
    header: 'Last name',
    cell: Field(OfText)
  }, {
    accessorKey: 'age',
    header: 'Age',
    cell: Field(OfNumber),
  }, {
    accessorKey: 'age',
    header: 'bold age',
    cell: Wrap(Field(OfText), { fontWeight: 'bolder' }),
  },
])

export function LegacyTable({ data }: { data: Person[] }) {
  const table = useTable({ columns, features, data, getRowId: (row) => row.id.toString(), });
  return <table>
    <thead>
      {table.getHeaderGroups().map(headerGroup => <tr key={headerGroup.id}>
        {headerGroup.headers.map((h) => <th key={h.id}><FlexRender header={h} /></th>)}
      </tr>)}
    </thead>
    <tbody>
      {table.getRowModel().rows.map((row) => (
        <tr key={row.id}>
          {row.getAllCells().map((c) => <td key={c.id}><FlexRender cell={c} /></td>)}
        </tr>
      ))}
    </tbody>
  </table>
}
