import {TerminalWindow} from '../components/TerminalWindow'
import {formatTORUSPrecise} from '../utils/utils.ts'
import {useParams} from 'react-router-dom'
import { TerminalLoading } from '../components/TerminalLoading.tsx'
import styled from 'styled-components'
import {CopyButton} from "../components/CopyButton.tsx";
import {TransfersTable} from "../components/TransfersTable.tsx";
import {ApiError, api, useApi} from "../api.ts";

export const DetailRow = styled.div`
  display: flex;
  padding: 1px 0;
  border-bottom: 1px solid #0050a1;

  &:last-child {
    border-bottom: none;
  }
`

export const DetailLabel = styled.div`
  width: 200px;
  padding-left: 5px;
  color: #00c4ff;
`

export const DetailValue = styled.div.attrs({className: "overflow-x-auto whitespace-nowrap"})`
  flex-grow: 1;
  color: #ffffff;
`

export const AccountDetails = () => {
  const { address } = useParams()
  const { loading, error, data } = useApi(() => api.account(address!), [address])

  if (!address) {
    return <div>Error: No address provided</div>
  }

  // Genesis-only senders (e.g. CommuneBridge) have no balance record but do
  // have transfers; render the table either way.
  const notFound = error instanceof ApiError && error.status === 404

  return (
      <TerminalWindow title={`view_account`}>
        {loading && <TerminalLoading />}
        {error && !notFound && <div>Error: {error.message}</div>}
        <DetailRow>
          <DetailLabel>Address:</DetailLabel>
          <DetailValue>{address} <CopyButton textToCopy={address}/></DetailValue>
        </DetailRow>
        {notFound && (
            <DetailRow>
              <DetailLabel>Balance:</DetailLabel>
              <DetailValue>no balance record</DetailValue>
            </DetailRow>
        )}
        {data && (
            <>
              <DetailRow>
                <DetailLabel>Total Balance:</DetailLabel>
                <DetailValue>{formatTORUSPrecise(Number(data.total))}</DetailValue>
              </DetailRow>
              <DetailRow>
                <DetailLabel>Free Balance:</DetailLabel>
                <DetailValue>{formatTORUSPrecise(Number(data.free))}</DetailValue>
              </DetailRow>
              <DetailRow>
                <DetailLabel>Staked Balance:</DetailLabel>
                <DetailValue>{formatTORUSPrecise(Number(data.staked))}</DetailValue>
              </DetailRow>
            </>
        )}
        <div style={{paddingTop: '10px'}}>
          <TransfersTable address={address} />
        </div>
      </TerminalWindow>
  )
}
