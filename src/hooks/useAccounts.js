import { useState, useEffect } from 'react';
import { fetchAccounts } from '../api/accountsApi';

const useAccounts = () => {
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

  return { accounts, loading, error, setAccounts };
};

export default useAccounts;