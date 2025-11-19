import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import BudgetManager from './components/BudgetManager';
import { getTransactions, saveTransactions, getBudgets, saveBudgets } from './utils/storage';
import './App.css';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    setTransactions(getTransactions());
    setBudgets(getBudgets());
  }, []);

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now().toString(),
      timestamp: Date.now()
    };
    const updated = [newTransaction, ...transactions];
    setTransactions(updated);
    saveTransactions(updated);
  };

  const deleteTransaction = (id) => {
    const updated = transactions.filter(t => t.id !== id);
    setTransactions(updated);
    saveTransactions(updated);
  };

  const updateBudget = (category, limit) => {
    const updated = [...budgets];
    const index = updated.findIndex(b => b.category === category);
    if (index >= 0) {
      updated[index].limit = limit;
    } else {
      updated.push({ category, limit });
    }
    setBudgets(updated);
    saveBudgets(updated);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>💰 Finance Dashboard</h1>
        <nav className="tabs">
          <button 
            className={activeTab === 'dashboard' ? 'active' : ''} 
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button 
            className={activeTab === 'transactions' ? 'active' : ''} 
            onClick={() => setActiveTab('transactions')}
          >
            Transactions
          </button>
          <button 
            className={activeTab === 'budget' ? 'active' : ''} 
            onClick={() => setActiveTab('budget')}
          >
            Budget
          </button>
        </nav>
      </header>

      <main className="main">
        {activeTab === 'dashboard' && (
          <Dashboard 
            transactions={transactions} 
            budgets={budgets}
          />
        )}
        
        {activeTab === 'transactions' && (
          <>
            <TransactionForm onAdd={addTransaction} />
            <TransactionList 
              transactions={transactions}
              onDelete={deleteTransaction}
              filterCategory={filterCategory}
              filterType={filterType}
              setFilterCategory={setFilterCategory}
              setFilterType={setFilterType}
            />
          </>
        )}
        
        {activeTab === 'budget' && (
          <BudgetManager 
            budgets={budgets}
            transactions={transactions}
            onUpdateBudget={updateBudget}
          />
        )}
      </main>
    </div>
  );
}

export default App;