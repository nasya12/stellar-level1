import { useState } from 'react'
import {
  isConnected,
  requestAccess,
} from '@stellar/freighter-api'

export function WalletSection({ publicKey, onConnect, onDisconnect }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [freighterMissing, setFreighterMissing] = useState(false)

  async function connect() {
    setLoading(true)
    setError(null)
    setFreighterMissing(false)
    try {
      // v6 API: returns { isConnected: boolean, error? }
      const connStatus = await isConnected()
      if (!connStatus.isConnected) {
        setFreighterMissing(true)
        setLoading(false)
        return
      }

      // requestAccess returns { address: string, error? }
      const accessResult = await requestAccess()
      if (accessResult.error) {
        setError(accessResult.error.message || 'Access denied by Freighter')
        setLoading(false)
        return
      }

      if (!accessResult.address) {
        setError('Could not get public key from Freighter')
        setLoading(false)
        return
      }

      onConnect(accessResult.address)
    } catch (err) {
      setError(err.message || 'Failed to connect wallet')
    } finally {
      setLoading(false)
    }
  }

  function truncate(key) {
    return key ? `${key.slice(0, 6)}…${key.slice(-6)}` : ''
  }

  return (
    <section className="card">
      <h2>Wallet</h2>

      {freighterMissing && (
        <div className="alert alert-warn">
          Freighter is not installed.{' '}
          <a
            href="https://freighter.app"
            target="_blank"
            rel="noreferrer"
          >
            Install Freighter →
          </a>
        </div>
      )}

      {error && <div className="alert alert-error">{error}</div>}

      {publicKey ? (
        <div className="wallet-connected">
          <div className="wallet-info">
            <span className="dot green" />
            <span className="wallet-label">Connected</span>
          </div>
          <div className="wallet-address" title={publicKey}>
            {truncate(publicKey)}
          </div>
          <button className="btn btn-secondary" onClick={onDisconnect}>
            Disconnect
          </button>
        </div>
      ) : (
        <button className="btn btn-primary" onClick={connect} disabled={loading}>
          {loading ? 'Connecting…' : 'Connect Wallet'}
        </button>
      )}
    </section>
  )
}
