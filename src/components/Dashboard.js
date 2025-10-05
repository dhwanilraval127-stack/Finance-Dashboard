import React, { useState } from 'react';

const Dashboard = ({ totals, budget, setBudget }) => {
  const [editingBudget, setEditingBudget] = useState(false);
  const [tempBudget, setTempBudget] = useState(budget);

  const handleBudgetSave = () => {
    setBudget(parseFloat(tempBudget) || 0);
    setEditingBudget(false);
  };

  const savingsRate = totals.income > 0 
    ? ((totals.balance / totals.income) * 100).toFixed(1) 
    : 0;

  return (
    <div className="dashboard">
      <div className="stats-grid">
        <div className="stat-card income">
          <div className="stat-icon">💵</div>
          <div className="stat-content">
            <h3>Total Income</h3>
            <p className="stat-value">${totals.income.toFixed(2)}</p>
          </div>
        </div>
        
        <div className="stat-card expense">
          <div className="stat-icon">💸</div>
          <div className="stat-content">
            <h3>Total Expenses</h3>
            <p className="stat-value">${totals.expenses.toFixed(2)}</p>
          </div>
        </div>
        
        <div className="stat-card balance">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Balance</h3>
            <p className="stat-value">${totals.balance.toFixed(2)}</p>
          </div>
        </div>
        
        <div className="stat-card budget">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <h3>Monthly Budget</h3>
            {editingBudget ? (
              <div className="budget-edit">
                <input
                  type="number"
                  value={tempBudget}
                  onChange={(e) => setTempBudget(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleBudgetSave()}
                />
                <button onClick={handleBudgetSave}>✓</button>
                <button onClick={() => setEditingBudget(false)}>✕</button>
              </div>
            ) : (
              <p className="stat-value" onClick={() => setEditingBudget(true)}>
                ${budget.toFixed(2)} <span className="edit-hint">✏️</span>
              </p>
            )}
          </div>
        </div>
      </div>
      
      <div className="savings-indicator">
        <h3>Savings Rate</h3>
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${Math.min(savingsRate, 100)}%` }}
          >
            <span>{savingsRate}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;