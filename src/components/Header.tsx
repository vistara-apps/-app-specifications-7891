import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Zap, Bell } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 glass">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-accent to-primary">
              <Zap className="w-6 h-6 text-bg" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-text-primary">AlphaBot</h1>
              <p className="text-xs text-text-secondary hidden sm:block">BSC Trading & Monitoring</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button className="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
              <Bell className="w-5 h-5 text-text-secondary" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full"></span>
            </button>
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
}