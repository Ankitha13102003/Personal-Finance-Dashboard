import React from 'react';
import { Trash2 } from 'lucide-react';
import { formatCurrency, categories } from '../utils/helpers';

function TransactionList({ transactions, onDelete, filterCategory, filterType, setFilterCategory, setFilterType }) {
  const filteredTransactions = transactions.filter(t => {
    const categoryMatch = filterCategory === 'all' || t.category === filterCategory;
    const typeMatch = filterType === 'all' || t.type === filterType;
    return categoryMatch && typeMatch;
  });

  const allCategories = [...new Set(transactions.map(t => t.category))];

  return (
    <div className="transaction-list">
      <div className="list-header">
        <h2>Transactions ({filteredTransactions.length})</h2>
        <div className="filters">
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
            <option value="all">All Categories</option>
            {allCategories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {filteredTransactions.length === 0 ? (
        <p className="no-transactions">No transactions found</p>
      ) : (
        <div className="transactions">
          {filteredTransactions.map(transaction => (
            <div key={transaction.id} className={`transaction-item ${transaction.type}`}>
              <div className="transaction-info">
                <div className="transaction-main">
                  <span className="category">{transaction.category}</span>
                  <span className={`amount ${transaction.type}`}>
                    {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                  </span>
                </div>
                <div className="transaction-meta">
                  {transaction.description && <span className="description">{transaction.description}</span>}
                  <span className="date">{new Date(transaction.date).toLocaleDateString('en-IN')}</span>
                </div>
              </div>
              <button 
                className="delete-btn" 
                onClick={() => onDelete(transaction.id)}
                title="Delete transaction"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TransactionList;