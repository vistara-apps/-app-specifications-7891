import { LayoutDashboard, Target, Cpu, Radar, Shield, CreditCard } from 'lucide-react';

type View = 'dashboard' | 'snipe' | 'strategies' | 'discovery' | 'security' | 'subscription';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

const menuItems = [
  { id: 'dashboard' as View, label: 'Dashboard', icon: LayoutDashboard },
  { id: 'snipe' as View, label: 'Snipe Engine', icon: Target },
  { id: 'strategies' as View, label: 'Strategies', icon: Cpu },
  { id: 'discovery' as View, label: 'Token Discovery', icon: Radar },
  { id: 'security' as View, label: 'Security', icon: Shield },
  { id: 'subscription' as View, label: 'Subscription', icon: CreditCard },
];

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  return (
    <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col lg:pt-16">
      <div className="flex flex-col gap-y-2 px-4 py-6">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-accent/20 to-primary/20 text-accent border border-accent/30'
                  : 'text-text-secondary hover:bg-white/5 hover:text-text-primary'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}