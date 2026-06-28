import { useState, useEffect } from 'react'
import { Horizon } from '@stellar/stellar-sdk'

const server = new Horizon.Server('https://horizon-testnet.stellar.org')

export function BalanceSection({ publicKey, balance, onBalanceUpdate }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function fetchBalance() {
    setLoading(true)
    setError(null)
    try {
      const account = await server.loadAccount(publicKey)
      const native = account.balances.find((b) => b.asset_type === 'native')
      onBalanceUpdate(native ? native.balance : '0')
    } catch (err) {
      if (err.response?.status === 404) {
        setError('Account not found on testnet. Fund it at friendbot.stellar.org')
      } else {
        setError(err.message || 'Failed to fetch balance')
      }
      onBalanceUpdate(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBalance()
  }, [publicKey])

  return (
    <section className="card">
      <div className="section-header">
        <h2>Balance</h2>
        <button className="btn btn-ghost" onClick={fetchBalance} disabled={loading}>
          {loading ? '⟳' : '↻ Refresh'}
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading && !balance && <div className="skeleton" />}

      {balance !== null && !loading && (
        <div className="balance-display">
          <span className="balance-amount">{parseFloat(balance).toFixed(7)}</span>
          <span className="balance-unit">XLM</span>
        </div>
      )}
    </section>
  )
}
