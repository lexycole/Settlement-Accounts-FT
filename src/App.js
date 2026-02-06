import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import SettlementAccounts from './pages/SettlementAccounts/SettlementAccounts';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SettlementAccounts />} />
      </Routes>
    </Router>
  );
}

export default App;