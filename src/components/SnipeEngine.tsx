import { useState } from 'react';
import { Target, Settings, Play, Pause } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { ToggleSwitch } from './ui/ToggleSwitch';

export function SnipeEngine() {
  const [snipeConfig, setSnipeConfig] = useState({
    amount: '0.1',
    slippage: '12',
    gasPrice: 'fast',
    maxPriceImpact: '5',
    minLiquidity: '10',
    antiRug: true,
    targetToken: '',
  });

  const [activeSnipes, setActiveSnipes] = useState([
    { id: 1, token: 'ALPHA', status: 'pending', amount: '0.1 BNB' },
    { id: 2, token: 'BETA', status: 'active', amount: '0.2 BNB' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-text-primary mb-2">Launch Snipe Engine</h2>
          <p className="text-text-secondary">Configure and deploy automated token sniping</p>
        </div>
        <Target className="w-8 h-8 text-accent" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-6 text-text-primary flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Snipe Configuration
          </h3>

          <div className="space-y-4">
            <Input
              label="Target Token Address (Optional)"
              placeholder="0x..."
              value={snipeConfig.targetToken}
              onChange={(e) => setSnipeConfig({ ...snipeConfig, targetToken: e.target.value })}
            />

            <Input
              label="Purchase Amount (BNB)"
              type="number"
              placeholder="0.1"
              value={snipeConfig.amount}
              onChange={(e) => setSnipeConfig({ ...snipeConfig, amount: e.target.value })}
            />

            <Input
              label="Slippage Tolerance (%)"
              type="number"
              placeholder="12"
              value={snipeConfig.slippage}
              onChange={(e) => setSnipeConfig({ ...snipeConfig, slippage: e.target.value })}
            />

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Gas Price
              </label>
              <select
                value={snipeConfig.gasPrice}
                onChange={(e) => setSnipeConfig({ ...snipeConfig, gasPrice: e.target.value })}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="average">Average</option>
                <option value="fast">Fast</option>
                <option value="instant">Instant</option>
              </select>
            </div>

            <Input
              label="Max Price Impact (%)"
              type="number"
              placeholder="5"
              value={snipeConfig.maxPriceImpact}
              onChange={(e) => setSnipeConfig({ ...snipeConfig, maxPriceImpact: e.target.value })}
            />

            <Input
              label="Min Liquidity (BNB)"
              type="number"
              placeholder="10"
              value={snipeConfig.minLiquidity}
              onChange={(e) => setSnipeConfig({ ...snipeConfig, minLiquidity: e.target.value })}
            />

            <ToggleSwitch
              label="Enable Anti-Rug Pull Analysis"
              checked={snipeConfig.antiRug}
              onChange={(checked) => setSnipeConfig({ ...snipeConfig, antiRug: checked })}
            />

            <Button variant="primary" className="w-full">
              <Play className="w-4 h-4 mr-2" />
              Deploy Snipe
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-6 text-text-primary">Active Snipes</h3>

          <div className="space-y-3">
            {activeSnipes.map((snipe) => (
              <div key={snipe.id} className="p-4 rounded-lg bg-white/5 border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      snipe.status === 'active' ? 'bg-success animate-pulse' : 'bg-warning'
                    }`}></div>
                    <span className="font-medium text-text-primary">{snipe.token}</span>
                  </div>
                  <span className="text-xs px-2 py-1 rounded bg-accent/20 text-accent">
                    {snipe.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Amount: {snipe.amount}</span>
                  <button className="text-danger hover:text-danger/80">
                    <Pause className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 rounded-lg bg-accent/10 border border-accent/30">
            <p className="text-sm text-accent">
              <strong>Pro Tip:</strong> Enable anti-rug analysis to automatically scan contracts before execution.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}