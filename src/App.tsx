import { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { SnipeEngine } from './components/SnipeEngine';
import { AutomatedStrategies } from './components/AutomatedStrategies';
import { TokenDiscovery } from './components/TokenDiscovery';
import { SecurityAnalytics } from './components/SecurityAnalytics';
import { Subscription } from './components/Subscription';

type View = 'dashboard' | 'snipe' | 'strategies' | 'discovery' | 'security' | 'subscription';

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'snipe':
        return <SnipeEngine />;
      case 'strategies':
        return <AutomatedStrategies />;
      case 'discovery':
        return <TokenDiscovery />;
      case 'security':
        return <SecurityAnalytics />;
      case 'subscription':
        return <Subscription />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <div className="flex">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 ml-0 lg:ml-64">
          <div className="max-w-7xl mx-auto">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;