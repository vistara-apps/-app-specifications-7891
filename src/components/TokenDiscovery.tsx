import { useState } from 'react';
import { Radar, ExternalLink, AlertTriangle } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';

export function TokenDiscovery() {
  const [newTokens] = useState([
    {
      address: '0x1234...5678',
      name: 'AlphaToken',
      symbol: 'ALPHA',
      liquidity: '50 BNB',
      marketCap: '$125K',
      securityScore: 85,
      timeAgo: '2 min ago',
    },
    {
      address: '0x8765...4321',
      name: 'BetaCoin',
      symbol: 'BETA',
      liquidity: '120 BNB',
      marketCap: '$340K',
      securityScore: 72,
      timeAgo: '5 min ago',
    },
    {
      address: '0xabcd...efgh',
      name: 'GammaToken',
      symbol: 'GAMMA',
      liquidity: '25 BNB',
      marketCap: '$68K',
      securityScore: 45,
      timeAgo: '8 min ago',
    },
  ]);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-danger';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-text-primary mb-2">Token Discovery</h2>
          <p className="text-text-secondary">Real-time monitoring of new BSC token launches</p>
        </div>
        <Radar className="w-8 h-8 text-accent animate-pulse-slow" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-text-secondary mb-1">Tokens Today</p>
          <p className="text-2xl font-bold text-text-primary">247</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-text-secondary mb-1">Avg Security Score</p>
          <p className="text-2xl font-bold text-warning">68</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-text-secondary mb-1">High Risk Detected</p>
          <p className="text-2xl font-bold text-danger">12</p>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-text-primary">New Token Listings</h3>
          <Button variant="outline" size="sm">
            Filter
          </Button>
        </div>

        <div className="space-y-4">
          {newTokens.map((token) => (
            <div
              key={token.address}
              className="p-4 rounded-lg bg-white/5 border border-white/10 hover:border-accent/30 transition-all"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-lg font-semibold text-text-primary">
                      {token.name} ({token.symbol})
                    </h4>
                    <span className="text-xs text-text-secondary">{token.timeAgo}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-text-secondary">
                    <span className="font-mono">{token.address}</span>
                    <a
                      href={`https://bscscan.com/address/${token.address}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:text-accent/80"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div>
                    <p className="text-xs text-text-secondary mb-1">Liquidity</p>
                    <p className="text-sm font-medium text-text-primary">{token.liquidity}</p>
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary mb-1">Market Cap</p>
                    <p className="text-sm font-medium text-text-primary">{token.marketCap}</p>
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary mb-1">Security</p>
                    <p className={`text-sm font-bold ${getScoreColor(token.securityScore)}`}>
                      {token.securityScore}/100
                    </p>
                  </div>
                  <Button variant="primary" size="sm">
                    Snipe
                  </Button>
                </div>
              </div>

              {token.securityScore < 60 && (
                <div className="mt-3 p-2 rounded bg-danger/10 border border-danger/30 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-danger" />
                  <span className="text-xs text-danger">Low security score - proceed with caution</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}