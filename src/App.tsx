import { LegacyTable } from './legacy';
import { Table } from './tableHook'

export type Person = {
  id: number;
  firstName: string
  lastName: string
  age: number
}


const people: Person[] = [
  { id: 1, firstName: "Olivia", lastName: "Bennett", age: 34 },
  { id: 2, firstName: "Liam", lastName: "Carter", age: 28 },
  { id: 3, firstName: "Sophia", lastName: "Nguyen", age: 41 },
  { id: 4, firstName: "Noah", lastName: "Patel", age: 23 },
  { id: 5, firstName: "Emma", lastName: "Reyes", age: 37 },
  { id: 6, firstName: "Mason", lastName: "Foster", age: 52 },
  { id: 7, firstName: "Ava", lastName: "Kim", age: 29 },
  { id: 8, firstName: "Ethan", lastName: "Morales", age: 45 },
  { id: 9, firstName: "Isabella", lastName: "Walsh", age: 31 },
  { id: 10, firstName: "Lucas", lastName: "Andersson", age: 26 },
]

export function App() {
  return <div>
    <Table data={people} />
    <LegacyTable data={people}/>
  </div>
}