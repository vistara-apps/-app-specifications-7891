import { TrendingUp, Zap, Shield, Activity } from 'lucide-react';
import { Card } from './ui/Card';

export function Dashboard() {
  const stats = [
    { label: 'Active Snipes', value: '3', icon: Zap, color: 'text-accent' },
    { label: 'Running Strategies', value: '7', icon: Activity, color: 'text-primary' },
    { label: 'Tokens Monitored', value: '24', icon: TrendingUp, color: 'text-success' },
    { label: 'Security Alerts', value: '2', icon: Shield, color: 'text-danger' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-text-primary mb-2">Dashboard</h2>
        <p className="text-text-secondary">Monitor your trading activity and performance</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-text-primary">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg bg-white/5 ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-4 text-text-primary">Recent Activity</h3>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                <div>
                  <p className="text-sm font-medium text-text-primary">Token Sniped: ALPHA</p>
                  <p className="text-xs text-text-secondary">2 minutes ago</p>
                </div>
                <span className="text-success text-sm font-medium">+24.5%</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-4 text-text-primary">Performance</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-text-secondary">Win Rate</span>
                <span className="text-sm font-medium text-success">78%</span>
              </div>
              <div className="w-full bg-white/5 rounded-full h-2">
                <div className="bg-success h-2 rounded-full" style={{ width: '78%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-text-secondary">Total Profit</span>
                <span className="text-sm font-medium text-accent">+12.4 BNB</span>
              </div>
              <div className="w-full bg-white/5 rounded-full h-2">
                <div className="bg-accent h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}