import { WalletAdapterNetwork } from "@solana/wallet-adapter-base"
import { ConnectionProvider, WalletProvider } from "@solana/wallet-adapter-react"
import { WalletModalProvider } from "@solana/wallet-adapter-react-ui"
import { clusterApiUrl } from "@solana/web3.js"
import type React from "react"
import { useMemo } from "react"



export const WalletConfig = ({children} : {children : React.ReactElement}) => {


    const network = WalletAdapterNetwork.Devnet;

    const wallet = useMemo(() => [],[network]);
    // const endpoint = useMemo(() => clusterApiUrl(network),[network]);
    
    return <ConnectionProvider endpoint = {"https://solana-devnet.g.alchemy.com/v2/4tGSeMkMpr0ToCHfzoS_xJ6oZQ9TCCoQ"}>
        <WalletProvider wallets={wallet}>
            <WalletModalProvider>
                {children}
            </WalletModalProvider>
        </WalletProvider>
    </ConnectionProvider>
}