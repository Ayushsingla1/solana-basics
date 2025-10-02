
import { WalletDisconnectButton, WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import './App.css'
import { useConnection, useWallet } from '@solana/wallet-adapter-react'

function App() {

  const wallet = useWallet();
  const {connection} = useConnection();

  const airdropHandler = async() => {
    const msg = "hi there";

    if(!wallet) return;
    const perm = await wallet.signMessage!(Uint8Array.from(msg));
    const res = await connection.requestAirdrop(wallet.publicKey!,100000);
    console.log(res);
  }

  if(wallet.connected){
    return <div>
      <div>{wallet.publicKey?.toString()}</div>
      <div></div>
      <div>
        <button onClick={airdropHandler}>Airdrop</button>
      </div>
    </div>
  }
  else {
    return <div className=''>
        <WalletMultiButton/>
        <WalletDisconnectButton/>
      </div>
  }
}

export default App
