import React from 'react';

const BudgetAlert = ({ budget, currentExpenses }) => {
  const percentage = budget > 0 ? (currentExpenses / budget) * 100 : 0;
  const remaining = budget - currentExpenses;
  
  const getAlertClass = () => {
    if (percentage >= 100) return 'alert-danger';
    if (percentage >= 80) return 'alert-warning';
    return 'alert-success';
  };

  const getMessage = () => {
    if (percentage >= 100) {
      return `You've exceeded your budget by $${Math.abs(remaining).toFixed(2)}!`;
    }
    if (percentage >= 80) {
      return `Warning: You've used ${percentage.toFixed(0)}% of your budget`;
    }
    return `You have $${remaining.toFixed(2)} left in your budget`;
  };

  if (budget <= 0) return null;

  return (
    <div className={`budget-alert ${getAlertClass()}`}>
      <div className="alert-content">
        <span className="alert-icon">
          {percentage >= 100 ? '🚨' : percentage >= 80 ? '⚠️' : '✅'}
        </span>
        <span className="alert-message">{getMessage()}</span>
      </div>
      <div className="budget-progress">
        <div 
          className="budget-progress-fill"
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  );
};

export default BudgetAlert;