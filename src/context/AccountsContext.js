import React, { createContext, useState, useEffect } from 'react';
import { fetchAccounts } from '../api/accountsApi';

const AccountsContext = createContext();

export const AccountsProvider = ({ children }) => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadAccounts = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchAccounts();
        setAccounts(data);
      } catch (err) {
        setError(err.message || 'Failed to load accounts');
        console.error('Error loading accounts:', err);
      } finally {
        setLoading(false);
      }
    };
    loadAccounts();
  }, []);

  const value = {
    accounts,
    loading,
    error,
    setAccounts,
  };

  return (
    <AccountsContext.Provider value={value}>
      {children}
    </AccountsContext.Provider>
  );
};

export default AccountsContext;