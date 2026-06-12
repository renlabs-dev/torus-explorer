import { TerminalWindow } from '../components/TerminalWindow'
import { formatTORUS} from "../utils/utils.ts";
import { DataTable } from '../components/DataTable.tsx';
import { useState } from 'react';
import { PaginationControls } from '../components/PaginationControls.tsx';
import { TerminalLoading } from '../components/TerminalLoading.tsx';
import {ResponsiveAddress} from "../components/ResponsiveAddress.tsx";
import {api, useApi} from "../api.ts";

const ITEMS_PER_PAGE = 25;

export const Accounts = () => {
    const [currentPage, setCurrentPage] = useState(0);
    const { loading, error, data } = useApi(
      () => api.accounts({ limit: ITEMS_PER_PAGE, offset: currentPage * ITEMS_PER_PAGE }),
      [currentPage],
    );

    return (
        <TerminalWindow title="Accounts">
          {loading && <TerminalLoading/>}
          {error && <div>Error: {error.message}</div>}
          {data && (
              <>
                <DataTable
                    names={['Address', 'Total Balance', 'Free', 'Staked']}
                    records={data.items.map((account) => ({
                      id: account.address,
                      data: [
                        <ResponsiveAddress linkPath={'account'} address={account.address}/>,
                        formatTORUS(Number(account.total)),
                        formatTORUS(Number(account.free)),
                        formatTORUS(Number(account.staked))
                      ]
                    }))}
                />
                <PaginationControls
                    currentPage={currentPage}
                    hasMore={data.has_more}
                    onPageChange={setCurrentPage}
                />
              </>
          )}
        </TerminalWindow>
    );
};
