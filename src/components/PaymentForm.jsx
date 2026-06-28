import { useState } from 'react'
import {
  Horizon,
  TransactionBuilder,
  Networks,
  Operation,
  Asset,
} from '@stellar/stellar-sdk'
import { signTransaction } from '@stellar/freighter-api'

const server = new Horizon.Server('https://horizon-testnet.stellar.org')
const NETWORK_PASSPHRASE = Networks.TESTNET

export function PaymentForm({ publicKey }) {
  const [destination, setDestination] = useState('')
  const [amount, setAmount] = useState('')
  const [status, setStatus] = useState(null) // null | 'loading' | 'success' | 'error'
  const [txHash, setTxHash] = useState(null)
  const [errorMsg, setErrorMsg] = useState(null)

  function reset() {
    setStatus(null)
    setTxHash(null)
    setErrorMsg(null)
  }

  async function sendPayment(e) {
    e.preventDefault()
    reset()

    const dest = destination.trim()
    const amt = amount.trim()

    if (!dest || !amt) {
      setErrorMsg('Please fill in all fields.')
      setStatus('error')
      return
    }

    if (parseFloat(amt) <= 0) {
      setErrorMsg('Amount must be greater than 0.')
      setStatus('error')
      return
    }

    setStatus('loading')

    try {
      const sourceAccount = await server.loadAccount(publicKey)

      const tx = new TransactionBuilder(sourceAccount, {
        fee: '100',
        networkPassphrase: NETWORK_PASSPHRASE,
      })
        .addOperation(
          Operation.payment({
            destination: dest,
            asset: Asset.native(),
            amount: amt,
          })
        )
        .setTimeout(30)
        .build()

      const xdr = tx.toXDR()

      // v6 API: returns { signedTxXdr, signerAddress, error? }
      const signResult = await signTransaction(xdr, {
        networkPassphrase: NETWORK_PASSPHRASE,
      })

      if (signResult.error) {
        const msg = signResult.error.message || ''
        if (msg.toLowerCase().includes('declined') || msg.toLowerCase().includes('rejected')) {
          throw new Error('You rejected the transaction in Freighter.')
        }
        throw new Error(msg || 'Signing failed')
      }

      const txEnvelope = TransactionBuilder.fromXDR(signResult.signedTxXdr, NETWORK_PASSPHRASE)
      const result = await server.submitTransaction(txEnvelope)

      setTxHash(result.hash)
      setStatus('success')
      setDestination('')
      setAmount('')
    } catch (err) {
      let msg = err.message || 'Transaction failed'

      // Horizon extras
      if (err.response?.data?.extras?.result_codes) {
        const codes = err.response.data.extras.result_codes
        const opCode = codes.operations?.[0] || ''
        if (opCode === 'op_underfunded') msg = 'Insufficient XLM balance.'
        else if (opCode === 'op_no_destination') msg = 'Destination account does not exist on testnet.'
        else if (opCode === 'op_bad_auth') msg = 'Bad authentication on the transaction.'
        else msg = `Transaction failed: ${JSON.stringify(codes)}`
      }

      setErrorMsg(msg)
      setStatus('error')
    }
  }

  return (
    <section className="card">
      <h2>Send Payment</h2>

      <form onSubmit={sendPayment} noValidate>
        <div className="field">
          <label htmlFor="destination">Destination Address</label>
          <input
            id="destination"
            type="text"
            placeholder="G…"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            disabled={status === 'loading'}
            autoComplete="off"
            spellCheck="false"
          />
        </div>

        <div className="field">
          <label htmlFor="amount">Amount (XLM)</label>
          <input
            id="amount"
            type="number"
            placeholder="0.0000000"
            min="0.0000001"
            step="0.0000001"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={status === 'loading'}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary btn-full"
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Sending…' : 'Send XLM'}
        </button>
      </form>

      {status === 'loading' && (
        <div className="alert alert-info">
          Building and signing transaction… Check Freighter.
        </div>
      )}

      {status === 'success' && txHash && (
        <div className="alert alert-success">
          <strong>Transaction successful!</strong>
          <br />
          Hash:{' '}
          <a
            href={`https://stellar.expert/explorer/testnet/tx/${txHash}`}
            target="_blank"
            rel="noreferrer"
            className="tx-link"
          >
            {txHash.slice(0, 16)}…{txHash.slice(-8)}
          </a>
        </div>
      )}

      {status === 'error' && (
        <div className="alert alert-error">
          {errorMsg}
          <button className="btn-link" onClick={reset}>Dismiss</button>
        </div>
      )}
    </section>
  )
}
