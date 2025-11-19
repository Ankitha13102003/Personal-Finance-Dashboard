import React, { useState } from 'react';
import { categories } from '../utils/helpers';

function TransactionForm({ onAdd }) {
  const [formData, setFormData] = useState({
    type: 'expense',
    amount: '',
    category: 'Food',
    description: '',
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || formData.amount <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    
    onAdd({
      ...formData,
      amount: parseFloat(formData.amount)
    });

    setFormData({
      type: 'expense',
      amount: '',
      category: formData.type === 'expense' ? 'Food' : 'Salary',
      description: '',
      date: new Date().toISOString().split('T')[0]
    });
  };

  const handleTypeChange = (type) => {
    setFormData({
      ...formData,
      type,
      category: type === 'expense' ? 'Food' : 'Salary'
    });
  };

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <h2>Add Transaction</h2>
      
      <div className="form-group">
        <label>Type</label>
        <div className="type-toggle">
          <button
            type="button"
            className={formData.type === 'expense' ? 'active' : ''}
            onClick={() => handleTypeChange('expense')}
          >
            Expense
          </button>
          <button
            type="button"
            className={formData.type === 'income' ? 'active' : ''}
            onClick={() => handleTypeChange('income')}
          >
            Income
          </button>
        </div>
      </div>

      <div className="form-group">
        <label>Amount (₹)</label>
        <input
          type="number"
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          placeholder="Enter amount"
          required
        />
      </div>

      <div className="form-group">
        <label>Category</label>
        <select
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        >
          {categories[formData.type].map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Description</label>
        <input
          type="text"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Enter description"
        />
      </div>

      <div className="form-group">
        <label>Date</label>
        <input
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          required
        />
      </div>

      <button type="submit" className="submit-btn">Add Transaction</button>
    </form>
  );
}

export default TransactionForm;