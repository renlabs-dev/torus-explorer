import {useState} from "react";
import {api, useApi} from "../api.ts";
import {formatTORUS} from "../utils/utils.ts";
import {DataTable} from "./DataTable.tsx";
import {PaginationControls} from "./PaginationControls.tsx";
import {TerminalLoading} from "./TerminalLoading.tsx";
import {ResponsiveAddress} from "./ResponsiveAddress.tsx";
import {TimeStamp} from "./TimeStamp.tsx";

const ITEMS_PER_PAGE = 25;

export const TransfersTable = ({ address }: { address?: string }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const { loading, error, data } = useApi(
    () => api.transfers({ address, limit: ITEMS_PER_PAGE, offset: currentPage * ITEMS_PER_PAGE }),
    [address, currentPage],
  );

  return (
    <>
      {loading && <TerminalLoading/>}
      {error && <div>Error: {error.message}</div>}
      {data && <DataTable names={['Amount', 'From', 'To', 'Height', 'Timestamp']} records={data.items.map((transfer) => {
        return {id: `${transfer.block_height}-${transfer.event_index}`, data: [
          <div className={'text-left pl-2'}>{formatTORUS(Number(transfer.amount))}</div>,
          <ResponsiveAddress linkPath={'account'} address={transfer.from}/>,
          <ResponsiveAddress linkPath={'account'} address={transfer.to}/>,
          <span>{transfer.block_height}</span>,
          <TimeStamp timestamp={new Date(transfer.timestamp_ms).toISOString()}/>,
        ]}
      })} />}
      {data && <PaginationControls
        currentPage={currentPage}
        hasMore={data.has_more}
        onPageChange={setCurrentPage}
      />}
    </>
  )
}
