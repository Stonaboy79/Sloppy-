import React, { useState } from 'react';
import { ConnectButton, useDisconnectWallet } from '@mysten/dapp-kit';
import { ResidentCard } from './components/ResidentCard';
import { LoginScreen } from './components/LoginScreen';
import { Toaster } from 'react-hot-toast';
import { LogOut } from 'lucide-react';
import { clearDebugKeypair } from './utils/debugAuth';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userAddress, setUserAddress] = useState<string | null>(null);

  const { mutate: disconnect } = useDisconnectWallet();

  const handleLoginSuccess = (address: string) => {
    setUserAddress(address);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    clearDebugKeypair(); // デバッグキーを消去
    disconnect();
    setIsAuthenticated(false);
    setUserAddress(null);
  };

  if (!isAuthenticated) {
    return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen w-full bg-mesh flex items-center justify-center font-sans text-slate-800">
      <div className="w-full max-w-[390px] h-[85vh] max-h-[850px] glass-panel rounded-[40px] shadow-2xl overflow-hidden flex flex-col relative border border-white/50">

        {/* 1. Header */}
        <header className="bg-white/40 backdrop-blur-md p-4 flex justify-between items-center border-b border-white/50 z-30">
          <h2 className="text-slate-800 font-bold text-lg tracking-wide flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></span>
            Meow-Dapps
          </h2>
          <div className="flex items-center gap-2">
            <div className="scale-90 origin-right">
              <ConnectButton />
            </div>
            <button
              onClick={handleLogout}
              className="p-2 rounded-full hover:bg-white/50 text-slate-500 hover:text-red-500 transition-colors"
              title="ログアウト"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* 2. Main Content */}
        <main className="flex-1 overflow-y-auto relative p-4">
          <ResidentCard />
        </main>

        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              borderRadius: '12px',
              background: 'rgba(255, 255, 255, 0.9)',
              color: '#1e293b',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.5)',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            },
          }}
        />
      </div>
    </div>
  );
};

export default App;