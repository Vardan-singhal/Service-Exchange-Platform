import React, { useState } from 'react';
import { CreditCard, TrendingUp, Send, History, Gift } from 'lucide-react';
import { Button, Card, Badge, Input, Modal, Toast } from '../common';
import { useCreditsStore } from '../../utils/store';
import { formatCurrency, formatDate } from '../../utils/helpers';

export const CreditsMarketplace = () => {
  const { balance, transactions, setBalance, addTransaction } = useCreditsStore();
  const [activeTab, setActiveTab] = useState('marketplace');
  const [toast, setToast] = useState(null);
  const [showBuyModal, setShowBuyModal] = useState(false);
  const [buyAmount, setBuyAmount] = useState('');

  const creditPackages = [
    { credits: 50, price: 9.99, popular: false },
    { credits: 120, price: 19.99, popular: true, discount: '20% off' },
    { credits: 250, price: 39.99, popular: false },
    { credits: 500, price: 74.99, popular: false, discount: '25% off' },
  ];

  const handleBuyCredits = (credits, price) => {
    // Mock payment processing
    setBalance(balance + credits);
    addTransaction({
      id: Date.now().toString(),
      type: 'purchase',
      amount: credits,
      price: price,
      description: `Purchased ${credits} credits`,
      date: new Date(),
      status: 'completed',
    });
    setToast({
      type: 'success',
      message: `Successfully purchased ${credits} credits!`,
    });
  };

  const handleSendCredits = () => {
    if (!buyAmount || parseInt(buyAmount) > balance) {
      setToast({
        type: 'error',
        message: 'Invalid amount',
      });
      return;
    }

    setBalance(balance - parseInt(buyAmount));
    addTransaction({
      id: Date.now().toString(),
      type: 'sent',
      amount: parseInt(buyAmount),
      price: 0,
      description: `Sent ${buyAmount} credits to user`,
      date: new Date(),
      status: 'completed',
    });
    setBuyAmount('');
    setShowBuyModal(false);
    setToast({
      type: 'success',
      message: 'Credits sent successfully!',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-2xl mx-auto p-4">
          <h1 className="text-2xl font-bold mb-4">Credits Marketplace</h1>

          {/* Balance Card */}
          <Card className="p-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white border-0 mb-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Available Balance</p>
                <p className="text-3xl font-bold">{balance}</p>
                <p className="text-xs opacity-75 mt-1">Credits ≈ ${(balance * 0.15).toFixed(2)}</p>
              </div>
              <div className="text-4xl">💰</div>
            </div>
          </Card>

          {/* Tabs */}
          <div className="flex gap-2 border-b">
            {['marketplace', 'transactions', 'send'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors capitalize ${
                  activeTab === tab
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600'
                }`}
              >
                {tab === 'marketplace' && '🛒'}
                {tab === 'transactions' && '📊'}
                {tab === 'send' && '📤'}
                <span className="ml-2">{tab}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto p-4">
        {activeTab === 'marketplace' && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold mt-4">Buy Credits</h2>
            <p className="text-sm text-gray-600">
              Use credits to pay for services or reserve time with service providers.
            </p>

            <div className="grid grid-cols-2 gap-3 mt-4">
              {creditPackages.map(pkg => (
                <Card
                  key={pkg.credits}
                  className="p-4 cursor-pointer hover:shadow-md transition relative"
                >
                  {pkg.popular && (
                    <Badge variant="success" className="absolute top-3 right-3">
                      Popular
                    </Badge>
                  )}
                  {pkg.discount && (
                    <Badge variant="warning" className="absolute top-3 left-3 text-xs">
                      {pkg.discount}
                    </Badge>
                  )}

                  <div className="text-center pt-2">
                    <p className="text-2xl font-bold text-primary-600">{pkg.credits}</p>
                    <p className="text-xs text-gray-600 mb-2">Credits</p>
                    <p className="text-lg font-semibold mb-3">${pkg.price}</p>
                    <Button
                      variant={pkg.popular ? 'primary' : 'outline'}
                      size="sm"
                      onClick={() => handleBuyCredits(pkg.credits, pkg.price)}
                      className="w-full"
                    >
                      Buy Now
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {/* How it works */}
            <Card className="p-4 mt-6">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Gift className="w-5 h-5 text-primary-600" />
                How it Works
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ Buy credits to pay for services</li>
                <li>✓ Earn credits by offering services</li>
                <li>✓ Credits never expire</li>
                <li>✓ Refund available within 30 days</li>
              </ul>
            </Card>

            {/* Promo Code */}
            <Card className="p-4">
              <h3 className="font-semibold mb-3">Have a Promo Code?</h3>
              <div className="flex gap-2">
                <Input
                  placeholder="Enter promo code"
                  className="flex-1"
                />
                <Button variant="secondary">Apply</Button>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'transactions' && (
          <div className="space-y-3 mt-4">
            <h2 className="text-lg font-semibold">Transaction History</h2>

            {transactions.length === 0 ? (
              <Card className="p-8 text-center">
                <History className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-600">No transactions yet</p>
              </Card>
            ) : (
              transactions.map(tx => (
                <Card key={tx.id} className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        {tx.type === 'purchase' && '💳'}
                        {tx.type === 'earned' && '⭐'}
                        {tx.type === 'sent' && '📤'}
                        {tx.type === 'redeemed' && '✓'}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{tx.description}</p>
                        <p className="text-xs text-gray-600">{formatDate(tx.date)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-semibold ${
                        tx.type === 'purchase' || tx.type === 'sent' || tx.type === 'redeemed'
                          ? 'text-danger-600'
                          : 'text-success-600'
                      }`}>
                        {(tx.type === 'purchase' || tx.type === 'sent' || tx.type === 'redeemed') ? '-' : '+'}
                        {tx.amount}
                      </p>
                      {tx.price > 0 && (
                        <p className="text-xs text-gray-600">${tx.price}</p>
                      )}
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}

        {activeTab === 'send' && (
          <div className="space-y-4 mt-4">
            <h2 className="text-lg font-semibold">Send Credits to User</h2>
            <p className="text-sm text-gray-600">
              Share your credits with friends or service providers.
            </p>

            <Card className="p-4">
              <Input
                label="Recipient Username"
                placeholder="Enter username"
                className="mb-4"
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Amount
                </label>
                <div className="flex gap-2 mb-4">
                  <Input
                    type="number"
                    value={buyAmount}
                    onChange={(e) => setBuyAmount(e.target.value)}
                    placeholder="0"
                    max={balance}
                  />
                  <div className="p-2.5 bg-gray-100 rounded-lg text-sm font-medium text-gray-700">
                    / {balance}
                  </div>
                </div>
              </div>

              <textarea
                placeholder="Add a message (optional)"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 mb-4"
                rows="3"
              />

              <Button
                variant="primary"
                onClick={handleSendCredits}
                className="w-full"
              >
                <Send className="w-4 h-4 mr-2" />
                Send Credits
              </Button>
            </Card>

            <Card className="p-4 bg-primary-50 border-primary-200">
              <p className="text-sm text-primary-900">
                <strong>💡 Tip:</strong> Sending credits is a great way to reward helpful users or prepay for services.
              </p>
            </Card>
          </div>
        )}
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};
