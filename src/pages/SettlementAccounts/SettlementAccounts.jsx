import React, { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import Sidebar from '../../components/Sidebar/Sidebar';
import Header from '../../components/Header/Header';
import AccountCard from '../../components/AccountCard/AccountCard';
import Button from '../../components/Button/Button';
import InfoBox from '../../components/InfoBox/InfoBox';
import useAccounts from '../../hooks/useAccounts';

const SettlementAccounts = () => {
  const { accounts, loading, error } = useAccounts();

  const handleEdit = (account) => {
    console.log('Edit account:', account);
  };

  const handleDelete = (accountId) => {
    console.log('Delete account:', accountId);
  };

  const handleSetPrimary = (accountId) => {
    console.log('Set as primary:', accountId);
  };

  const handleContactSupport = () => {
    console.log('Contact support clicked');
  };

  const handleAddAccount = () => {
    console.log('Add new account clicked');
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <div className="flex-1 overflow-auto">
          <main className="px-8 py-8">
            {/* Header Section */}
            <div className="flex justify-between items-start mb-10">
              <div className="flex-1">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">Settlement Accounts</h1>
                <p className="text-gray-600 text-base">Manage the bank accounts where your settlements are paid out.</p>
              </div>
              <Button 
                icon={FiPlus} 
                className="flex-shrink-0 ml-6 shadow-lg"
                onClick={handleAddAccount}
              >
                Add New Account
              </Button>
            </div>

            {/* About Settlement Accounts */}
            <div className="mb-10">
              <InfoBox
                title="About Settlement Accounts"
                content="Settlement accounts are external bank accounts where you receive payouts from your wallet. Ensure the account name matches your registered business name to avoid delays. Changes to settlement accounts may require additional verification."
                type="info"
              />
            </div>

            {/* Main Content with Flexbox - Side by Side */}
            <div className="flex gap-8">
              {/* Left Section - Your Linked Accounts */}
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Linked Accounts</h2>

                {/* Loading State */}
                {loading && (
                  <div className="bg-white rounded-xl border border-gray-200 p-12 text-center shadow-sm">
                    <div className="flex justify-center mb-4">
                      <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                    </div>
                    <p className="text-gray-600 font-medium">Loading accounts...</p>
                  </div>
                )}

                {/* Error State */}
                {error && !loading && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-6 shadow-sm">
                    <h4 className="font-bold text-red-900 mb-2">Error Loading Accounts</h4>
                    <p className="text-red-700 text-sm mb-4">{error}</p>
                    <Button 
                      variant="danger" 
                      size="sm"
                      onClick={() => window.location.reload()}
                    >
                      Try Again
                    </Button>
                  </div>
                )}

                {/* Accounts List */}
                {!loading && !error && (
                  <div className="space-y-4">
                    {accounts && accounts.length > 0 ? (
                      accounts.map((account) => (
                        <AccountCard
                          key={account.id}
                          account={account}
                          onEdit={handleEdit}
                          onDelete={handleDelete}
                          onSetPrimary={handleSetPrimary}
                        />
                      ))
                    ) : (
                      <div className="bg-white rounded-xl border border-gray-200 p-12 text-center shadow-sm">
                        <p className="text-gray-600 font-medium">No accounts linked yet. Add one to get started.</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Right Section - Help Box */}
              <div className="w-80 flex-shrink-0">
                <InfoBox
                  type="help"
                  title="Need help?"
                  content="Having trouble adding an account or receiving settlements? Our support team is here to assist you."
                  buttonText="Contact Support"
                  onButtonClick={handleContactSupport}
                />
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default SettlementAccounts;