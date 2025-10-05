import React from 'react';

const TransactionList = ({ transactions, onDelete }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'Food': '🍔',
      'Transport': '🚗',
      'Shopping': '🛍️',
      'Bills': '📄',
      'Entertainment': '🎮',
      'Health': '🏥',
      'Salary': '💼',
      'Freelance': '💻',
      'Investment': '📈',
      'Gift': '🎁',
      'Other': '📌'
    };
    return icons[category] || '📌';
  };

  if (transactions.length === 0) {
    return (
      <div className="empty-state">
        <p>No transactions yet. Add your first transaction!</p>
      </div>
    );
  }

  return (
    <div className="transaction-list">
      {transactions.map((transaction, index) => (
        <div 
          key={transaction.id} 
          className={`transaction-item ${transaction.type}`}
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <div className="transaction-left">
            <span className="category-icon">{getCategoryIcon(transaction.category)}</span>
            <div className="transaction-details">
              <h4>{transaction.category}</h4>
              {transaction.description && (
                <p className="description">{transaction.description}</p>
              )}
              <span className="date">{formatDate(transaction.date)}</span>
            </div>
          </div>
          
          <div className="transaction-right">
            <span className={`amount ${transaction.type}`}>
              {transaction.type === 'income' ? '+' : '-'}${parseFloat(transaction.amount).toFixed(2)}
            </span>
            <button 
              className="delete-btn"
              onClick={() => onDelete(transaction.id)}
              aria-label="Delete transaction"
            >
              🗑️
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionList;