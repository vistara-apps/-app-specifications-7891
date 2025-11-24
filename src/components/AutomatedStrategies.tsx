import { useState } from 'react';
import { Cpu, Plus, TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';

export function AutomatedStrategies() {
  const [strategies] = useState([
    {
      id: 1,
      name: 'BNB Grid Trading',
      type: 'Grid Trading',
      token: 'BNB/USDT',
      status: 'active',
      profit: '+5.2%',
      trades: 24,
    },
    {
      id: 2,
      name: 'CAKE Take Profit',
      type: 'Take Profit',
      token: 'CAKE',
      status: 'active',
      profit: '+12.8%',
      trades: 3,
    },
    {
      id: 3,
      name: 'ETH Stop Loss',
      type: 'Stop Loss',
      token: 'ETH',
      status: 'paused',
      profit: '-2.1%',
      trades: 1,
    },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-text-primary mb-2">Automated Strategies</h2>
          <p className="text-text-secondary">Manage your trading bots and strategies</p>
        </div>
        <Button variant="primary">
          <Plus className="w-4 h-4 mr-2" />
          New Strategy
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {strategies.map((strategy) => (
          <Card key={strategy.id} className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-gradient-to-br from-accent/20 to-primary/20">
                  <Cpu className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary mb-1">{strategy.name}</h3>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-text-secondary">
                    <span className="px-2 py-1 rounded bg-white/5">{strategy.type}</span>
                    <span>•</span>
                    <span>{strategy.token}</span>
                    <span>•</span>
                    <span>{strategy.trades} trades</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className={`text-lg font-bold ${
                    strategy.profit.startsWith('+') ? 'text-success' : 'text-danger'
                  }`}>
                    {strategy.profit.startsWith('+') ? (
                      <TrendingUp className="w-4 h-4 inline mr-1" />
                    ) : (
                      <TrendingDown className="w-4 h-4 inline mr-1" />
                    )}
                    {strategy.profit}
                  </div>
                  <div className={`text-xs px-2 py-1 rounded mt-1 ${
                    strategy.status === 'active'
                      ? 'bg-success/20 text-success'
                      : 'bg-warning/20 text-warning'
                  }`}>
                    {strategy.status}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm">Edit</Button>
                  <Button variant="ghost" size="sm">
                    {strategy.status === 'active' ? 'Pause' : 'Resume'}
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4 text-text-primary">Strategy Types</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {['Limit Buy/Sell', 'Stop Loss', 'Take Profit', 'Grid Trading', 'DCA', 'Trailing Stop'].map((type) => (
            <button
              key={type}
              className="p-4 rounded-lg bg-white/5 border border-white/10 hover:border-accent/50 transition-all text-left"
            >
              <p className="font-medium text-text-primary">{type}</p>
              <p className="text-xs text-text-secondary mt-1">Click to create</p>
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}