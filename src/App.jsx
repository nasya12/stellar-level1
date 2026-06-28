import { useState, useCallback } from 'react'
import { WalletSection } from './components/WalletSection'
import { BalanceSection } from './components/BalanceSection'
import { PaymentForm } from './components/PaymentForm'
import './App.css'

export default function App() {
  const [publicKey, setPublicKey] = useState(null)
  const [balance, setBalance] = useState(null)

  const handleConnect = useCallback((key) => {
    setPublicKey(key)
    setBalance(null)
  }, [])

  const handleDisconnect = useCallback(() => {
    setPublicKey(null)
    setBalance(null)
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <div className="logo">
          <span className="logo-star">✦</span> Stellar Pay
        </div>
        <span className="badge">Testnet</span>
      </header>

      <main className="app-main">
        <WalletSection
          publicKey={publicKey}
          onConnect={handleConnect}
          onDisconnect={handleDisconnect}
        />

        {publicKey && (
          <>
            <BalanceSection
              publicKey={publicKey}
              balance={balance}
              onBalanceUpdate={setBalance}
            />
            <PaymentForm publicKey={publicKey} />
          </>
        )}
      </main>

      <footer className="app-footer">
        Built on Stellar Testnet · Rise In White Belt Challenge
      </footer>
    </div>
  )
}
