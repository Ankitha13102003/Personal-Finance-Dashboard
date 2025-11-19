import React, { useState } from 'react';
import { categories, formatCurrency, groupByCategory } from '../utils/helpers';

function BudgetManager({ budgets, transactions, onUpdateBudget }) {
  const [selectedCategory, setSelectedCategory] = useState('Food');
  const [budgetAmount, setBudgetAmount] = useState('');

  const expenseTransactions = transactions.filter(t => t.type === 'expense');
  const spentByCategory = groupByCategory(expenseTransactions);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!budgetAmount || budgetAmount <= 0) {
      alert('Please enter a valid budget amount');
      return;
    }
    onUpdateBudget(selectedCategory, parseFloat(budgetAmount));
    setBudgetAmount('');
  };

  const getBudgetStatus = (category) => {
    const budget = budgets.find(b => b.category === category);
    const spent = spentByCategory[category] || 0;
    
    if (!budget) return null;
    
    const percentage = (spent / budget.limit) * 100;
    const remaining = budget.limit - spent;
    
    return {
      limit: budget.limit,
      spent,
      remaining,
      percentage: Math.min(percentage, 100),
      status: percentage >= 100 ? 'exceeded' : percentage >= 80 ? 'warning' : 'ok'
    };
  };

  return (
    <div className="budget-manager">
      <div className="budget-form-card">
        <h2>Set Budget</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.expense.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Budget Amount (₹)</label>
            <input
              type="number"
              value={budgetAmount}
              onChange={(e) => setBudgetAmount(e.target.value)}
              placeholder="Enter budget limit"
            />
          </div>
          <button type="submit" className="submit-btn">Set Budget</button>
        </form>
      </div>

      <div className="budget-overview">
        <h2>Budget Overview</h2>
        {categories.expense.map(category => {
          const status = getBudgetStatus(category);
          return (
            <div key={category} className="budget-item">
              <div className="budget-header">
                <span className="category-name">{category}</span>
                {status ? (
                  <span className="budget-amounts">
                    {formatCurrency(status.spent)} / {formatCurrency(status.limit)}
                  </span>
                ) : (
                  <span className="no-budget">No budget set</span>
                )}
              </div>
              {status && (
                <>
                  <div className="progress-bar">
                    <div 
                      className={`progress-fill ${status.status}`}
                      style={{ width: `${status.percentage}%` }}
                    />
                  </div>
                  <div className="budget-footer">
                    <span className={`remaining ${status.status}`}>
                      {status.remaining >= 0 
                        ? `${formatCurrency(status.remaining)} remaining`
                        : `${formatCurrency(Math.abs(status.remaining))} over budget`
                      }
                    </span>
                    <span className="percentage">{status.percentage.toFixed(0)}%</span>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default BudgetManager;