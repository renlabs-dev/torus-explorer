import { TerminalWindow } from '../components/TerminalWindow'
import { TransfersTable } from '../components/TransfersTable.tsx'

export const Transfers = () => {
  return (
    <TerminalWindow title="Transfers">
      <TransfersTable />
    </TerminalWindow>
  )
}
