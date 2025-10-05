import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Charts from './components/Charts';
import BudgetAlert from './components/BudgetAlert';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [budget, setBudget] = useState(5000);
  const [showForm, setShowForm] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedTransactions = localStorage.getItem('transactions');
    const savedBudget = localStorage.getItem('budget');
    const savedTheme = localStorage.getItem('darkMode');
    
    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions));
    }
    if (savedBudget) {
      setBudget(JSON.parse(savedBudget));
    }
    if (savedTheme) {
      setDarkMode(JSON.parse(savedTheme));
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('budget', JSON.stringify(budget));
  }, [budget]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now(),
      date: new Date().toISOString()
    };
    setTransactions([newTransaction, ...transactions]);
    setShowForm(false);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const calculateTotals = () => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);
    
    const expenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);
    
    return { income, expenses, balance: income - expenses };
  };

  const totals = calculateTotals();

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="icon">💰</span>
            Finance Dashboard
          </h1>
          <div className="header-controls">
            <button 
              className="theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        <Dashboard totals={totals} budget={budget} setBudget={setBudget} />
        
        <BudgetAlert 
          budget={budget} 
          currentExpenses={totals.expenses} 
        />

        <div className="content-grid">
          <div className="left-section">
            <div className="section-header">
              <h2>Transactions</h2>
              <button 
                className="add-button"
                onClick={() => setShowForm(!showForm)}
              >
                {showForm ? '✕ Cancel' : '+ Add Transaction'}
              </button>
            </div>
            
            {showForm && (
              <TransactionForm 
                onSubmit={addTransaction}
                onCancel={() => setShowForm(false)}
              />
            )}
            
            <TransactionList 
              transactions={transactions}
              onDelete={deleteTransaction}
            />
          </div>
          
          <div className="right-section">
            <Charts transactions={transactions} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;