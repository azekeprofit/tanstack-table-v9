import { createTableHook, tableFeatures } from '@tanstack/react-table';
import type { Person } from './App';
import type { CSSProperties, ReactNode } from 'react';


export function TextCell() {
  const cell = useCellContext<string>();
  return <span>text: {cell.getValue()}</span>
}

export function NumberCell() {
  const cell = useCellContext<number>();
  return <span>number: {cell.getValue()}</span>
}


export function Wrap({ children,style}:{ children: ReactNode, style: CSSProperties }) {
  return <div style={style}>{children}</div>
}

const features = tableFeatures({})

const { useAppTable, useCellContext, createAppColumnHelper } = createTableHook({
  features
})

const personColumnHelper = createAppColumnHelper<Person>()

const columns = personColumnHelper.columns([
  personColumnHelper.accessor('firstName', {
    header: 'First name',
    cell: ()=><TextCell/>,
  }),

  personColumnHelper.accessor('lastName', {
    header: 'Last name',
    cell: ()=><TextCell/>,
  }),

  personColumnHelper.accessor('age', {
    header: 'Age',
    cell: ()=><Wrap style={{ color: 'red' }}><NumberCell /></Wrap>,
  }),

  personColumnHelper.accessor('age', {
    header: 'Age 2',
    cell: ()=><NumberCell />,
  }),


  personColumnHelper.accessor('age', {
    header: 'bold age',
    cell: ()=><Wrap style={{fontWeight:'bolder'}}><TextCell /></Wrap>,
  }),

])

export function Table({ data }: { data: Person[] }) {
  const table = useAppTable({
    columns,
    getRowId: (row) => row.id.toString(),
    data,
    initialState: { bla: 1 },
  })

  return <table.AppTable> <table>
    <thead>
      {table.getHeaderGroups().map(headerGroup => <tr key={headerGroup.id}>
        {headerGroup.headers.map((h) => <table.AppHeader header={h} key={h.id}>{header => <th key={h.id}><header.FlexRender /></th>}</table.AppHeader>)}
      </tr>)}
    </thead>
    <tbody>
      {table.getRowModel().rows.map((row) => (
        <tr key={row.id}>
          {row.getAllCells().map((c) => (
            <table.AppCell cell={c} key={c.id}>
              {(cell) => <td><cell.FlexRender /></td>}
            </table.AppCell>
          ))}
        </tr>
      ))}
    </tbody>
  </table></table.AppTable>
}
