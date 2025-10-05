import React, { useState } from 'react';

const TransactionForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    type: 'expense',
    category: '',
    amount: '',
    description: ''
  });

  const categories = {
    expense: ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Other'],
    income: ['Salary', 'Freelance', 'Investment', 'Gift', 'Other']
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.amount && formData.category) {
      onSubmit(formData);
      setFormData({
        type: 'expense',
        category: '',
        amount: '',
        description: ''
      });
    }
  };

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <div className="type-toggle">
          <button
            type="button"
            className={`type-btn ${formData.type === 'income' ? 'active' : ''}`}
            onClick={() => setFormData({ ...formData, type: 'income', category: '' })}
          >
            Income
          </button>
          <button
            type="button"
            className={`type-btn ${formData.type === 'expense' ? 'active' : ''}`}
            onClick={() => setFormData({ ...formData, type: 'expense', category: '' })}
          >
            Expense
          </button>
        </div>
      </div>
      
      <div className="form-row">
                <div className="form-group">
          <label>Category</label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            required
          >
            <option value="">Select category</option>
            {categories[formData.type].map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        
        <div className="form-group">
          <label>Amount</label>
          <input
            type="number"
            step="0.01"
            placeholder="0.00"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            required
          />
        </div>
      </div>
      
      <div className="form-group">
        <label>Description (optional)</label>
        <input
          type="text"
          placeholder="Add a note..."
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>
      
      <div className="form-actions">
        <button type="submit" className="submit-btn">
          Add Transaction
        </button>
        <button type="button" className="cancel-btn" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default TransactionForm;