import React, { useState, useEffect } from 'react';
import { Shield, User, DollarSign, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const BasicEscrowDApp = () => {
  const [account, setAccount] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [escrows, setEscrows] = useState([]);
  const [activeTab, setActiveTab] = useState('create');
  
  // Form states
  const [buyer, setBuyer] = useState('');
  const [seller, setSeller] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  // Mock data for demonstration
  useEffect(() => {
    const mockEscrows = [
      {
        id: 1,
        buyer: '0x1234...5678',
        seller: '0x8765...4321',
        amount: '0.5',
        description: 'Website Development',
        status: 'active',
        createdAt: '2024-08-01'
      },
      {
        id: 2,
        buyer: '0x9876...1234',
        seller: '0x4321...8765',
        amount: '1.0',
        description: 'Logo Design',
        status: 'completed',
        createdAt: '2024-07-28'
      },
      {
        id: 3,
        buyer: '0x5555...9999',
        seller: '0x1111...3333',
        amount: '0.75',
        description: 'Smart Contract Audit',
        status: 'disputed',
        createdAt: '2024-07-25'
      }
    ];
    setEscrows(mockEscrows);
  }, []);

  const connectWallet = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        setLoading(true);
        // Simulate wallet connection
        setTimeout(() => {
          setAccount('0x1234567890123456789012345678901234567890');
          setIsConnected(true);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Failed to connect wallet:', error);
        setLoading(false);
      }
    } else {
      alert('Please install MetaMask to use this dApp');
    }
  };

  const createEscrow = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    if (!seller || !amount || !description) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(true);
    
    // Simulate escrow creation
    setTimeout(() => {
      const newEscrow = {
        id: escrows.length + 1,
        buyer: buyer || account,
        seller,
        amount,
        description,
        status: 'active',
        createdAt: new Date().toISOString().split('T')[0]
      };
      
      setEscrows([...escrows, newEscrow]);
      setBuyer('');
      setSeller('');
      setAmount('');
      setDescription('');
      setLoading(false);
      setActiveTab('manage');
    }, 2000);
  };

  const releaseEscrow = (escrowId) => {
    setEscrows(escrows.map(escrow => 
      escrow.id === escrowId 
        ? { ...escrow, status: 'completed' }
        : escrow
    ));
  };

  const disputeEscrow = (escrowId) => {
    setEscrows(escrows.map(escrow => 
      escrow.id === escrowId 
        ? { ...escrow, status: 'disputed' }
        : escrow
    ));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'disputed':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'disputed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-indigo-600" />
              <h1 className="text-2xl font-bold text-gray-900">EscrowGuard</h1>
            </div>
            
            {!isConnected ? (
              <button
                onClick={connectWallet}
                disabled={loading}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 disabled:opacity-50"
              >
                {loading ? 'Connecting...' : 'Connect Wallet'}
              </button>
            ) : (
              <div className="flex items-center space-x-3">
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  Connected
                </div>
                <div className="text-sm text-gray-600">
                  {`${account.slice(0, 6)}...${account.slice(-4)}`}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('create')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeTab === 'create'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Create Escrow
              </button>
              <button
                onClick={() => setActiveTab('manage')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeTab === 'manage'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Manage Escrows ({escrows.length})
              </button>
            </nav>
          </div>
        </div>

        {/* Create Escrow Tab */}
        {activeTab === 'create' && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Create New Escrow</h2>
                <p className="text-gray-600">Secure your transactions with smart contract escrow</p>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Buyer Address
                    </label>
                    <input
                      type="text"
                      value={buyer}
                      onChange={(e) => setBuyer(e.target.value)}
                      placeholder={`${account.slice(0, 6)}...${account.slice(-4)} (You)`}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Seller Address *
                    </label>
                    <input
                      type="text"
                      value={seller}
                      onChange={(e) => setSeller(e.target.value)}
                      placeholder="0x..."
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Escrow Amount (ETH) *
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
                      type="number"
                      step="0.001"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.1"
                      required
                      className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the service or product being escrowed..."
                    required
                    rows={4}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                  />
                </div>

                <button
                  onClick={createEscrow}
                  disabled={loading || !isConnected}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-6 rounded-lg font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Creating Escrow...' : 'Create Escrow'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Manage Escrows Tab */}
        {activeTab === 'manage' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Escrows</h2>
              
              {escrows.length === 0 ? (
                <div className="text-center py-12">
                  <Shield className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No escrows yet</h3>
                  <p className="text-gray-500">Create your first escrow to get started</p>
                </div>
              ) : (
                <div className="grid gap-6">
                  {escrows.map((escrow) => (
                    <div key={escrow.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          {getStatusIcon(escrow.status)}
                          <div>
                            <h3 className="font-semibold text-gray-900">{escrow.description}</h3>
                            <p className="text-sm text-gray-500">Created {escrow.createdAt}</p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(escrow.status)}`}>
                          {escrow.status.charAt(0).toUpperCase() + escrow.status.slice(1)}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <User className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-xs text-gray-500">Buyer</p>
                            <p className="text-sm font-medium">{`${escrow.buyer.slice(0, 6)}...${escrow.buyer.slice(-4)}`}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <User className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-xs text-gray-500">Seller</p>
                            <p className="text-sm font-medium">{`${escrow.seller.slice(0, 6)}...${escrow.seller.slice(-4)}`}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-xs text-gray-500">Amount</p>
                            <p className="text-sm font-medium">{escrow.amount} ETH</p>
                          </div>
                        </div>
                      </div>

                      {escrow.status === 'active' && (
                        <div className="flex space-x-3">
                          <button
                            onClick={() => releaseEscrow(escrow.id)}
                            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                          >
                            Release Funds
                          </button>
                          <button
                            onClick={() => disputeEscrow(escrow.id)}
                            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                          >
                            Dispute
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BasicEscrowDApp;