import { Shield, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { Card } from './ui/Card';

export function SecurityAnalytics() {
  const securityChecks = [
    { name: 'Contract Verified', status: 'pass', description: 'Source code is verified on BSCScan' },
    { name: 'Ownership Renounced', status: 'pass', description: 'Contract ownership has been renounced' },
    { name: 'Liquidity Locked', status: 'warning', description: 'Liquidity locked for 6 months' },
    { name: 'No Mint Function', status: 'pass', description: 'Contract cannot mint new tokens' },
    { name: 'No Hidden Fees', status: 'fail', description: 'High transfer tax detected (15%)' },
    { name: 'No Honeypot', status: 'pass', description: 'Sell function is accessible' },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pass':
        return <CheckCircle className="w-5 h-5 text-success" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-warning" />;
      case 'fail':
        return <XCircle className="w-5 h-5 text-danger" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-text-primary mb-2">Security Analytics</h2>
          <p className="text-text-secondary">Anti-rug pull protection and contract analysis</p>
        </div>
        <Shield className="w-8 h-8 text-accent" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-text-secondary mb-1">Tokens Analyzed</p>
          <p className="text-2xl font-bold text-text-primary">1,247</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-text-secondary mb-1">Rug Pulls Detected</p>
          <p className="text-2xl font-bold text-danger">23</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-text-secondary mb-1">Safe Tokens</p>
          <p className="text-2xl font-bold text-success">1,156</p>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-6 text-text-primary">Contract Analysis</h3>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-text-secondary">Overall Security Score</span>
            <span className="text-2xl font-bold text-warning">72/100</span>
          </div>
          <div className="w-full bg-white/5 rounded-full h-3">
            <div className="bg-gradient-to-r from-warning to-success h-3 rounded-full" style={{ width: '72%' }}></div>
          </div>
        </div>

        <div className="space-y-3">
          {securityChecks.map((check) => (
            <div
              key={check.name}
              className="p-4 rounded-lg bg-white/5 border border-white/10 flex items-start gap-3"
            >
              {getStatusIcon(check.status)}
              <div className="flex-1">
                <p className="font-medium text-text-primary mb-1">{check.name}</p>
                <p className="text-sm text-text-secondary">{check.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4 text-text-primary">Common Scam Patterns</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            'Honeypot Detection',
            'Rug Pull Indicators',
            'Hidden Mint Functions',
            'Excessive Transfer Taxes',
            'Blacklist Functions',
            'Ownership Privileges',
          ].map((pattern) => (
            <div key={pattern} className="p-3 rounded-lg bg-white/5 border border-white/10">
              <p className="text-sm font-medium text-text-primary">{pattern}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}