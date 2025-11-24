import { Check, CreditCard } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useState } from 'react';

export function Subscription() {
  const { createSession } = usePaymentContext();
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (tier: string) => {
    try {
      setLoading(true);
      await createSession();
      alert(`Successfully subscribed to ${tier} plan!`);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const plans = [
    {
      name: 'Basic',
      price: '$0.01',
      features: [
        '3 Active Snipes',
        '5 Automated Strategies',
        'Basic Token Discovery',
        'Email Alerts',
        'Community Support',
      ],
    },
    {
      name: 'Pro',
      price: '$0.02',
      features: [
        '10 Active Snipes',
        '20 Automated Strategies',
        'Advanced Token Discovery',
        'Real-time Alerts',
        'Priority Support',
        'Anti-Rug Analysis',
      ],
      popular: true,
    },
    {
      name: 'VIP',
      price: '$0.05',
      features: [
        'Unlimited Snipes',
        'Unlimited Strategies',
        'Premium Token Discovery',
        'Instant Alerts',
        'Dedicated Support',
        'Advanced Analytics',
        'Custom Strategies',
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-text-primary mb-2">Subscription Plans</h2>
          <p className="text-text-secondary">Choose the plan that fits your trading needs</p>
        </div>
        <CreditCard className="w-8 h-8 text-accent" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={`p-6 relative ${
              plan.popular ? 'border-2 border-accent shadow-card' : ''
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-bg text-xs font-bold rounded-full">
                POPULAR
              </div>
            )}

            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-text-primary mb-2">{plan.name}</h3>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-4xl font-bold text-accent">{plan.price}</span>
                <span className="text-text-secondary">/month</span>
              </div>
            </div>

            <ul className="space-y-3 mb-6">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-text-secondary">{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              variant={plan.popular ? 'primary' : 'outline'}
              className="w-full"
              onClick={() => handleSubscribe(plan.name)}
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Subscribe Now'}
            </Button>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4 text-text-primary">Payment Information</h3>
        <div className="space-y-3 text-sm text-text-secondary">
          <p>• All subscriptions are billed monthly in cryptocurrency</p>
          <p>• Cancel anytime - no long-term commitments</p>
          <p>• Upgrade or downgrade your plan at any time</p>
          <p>• 7-day money-back guarantee on all plans</p>
          <p>• Secure payments powered by x402 platform</p>
        </div>
      </Card>
    </div>
  );
}