import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { WalletConfig } from './wallet.tsx'

createRoot(document.getElementById('root')!).render(
  <WalletConfig>
    <App />
  </WalletConfig>
)
