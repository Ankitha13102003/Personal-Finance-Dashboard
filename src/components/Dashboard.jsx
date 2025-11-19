import React from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { calculateTotals, groupByCategory, formatCurrency } from '../utils/helpers';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#FF6B9D'];

function Dashboard({ transactions, budgets }) {
  const totals = calculateTotals(transactions);
  const balance = totals.income - totals.expense;
  
  const expenseTransactions = transactions.filter(t => t.type === 'expense');
  const categoryData = Object.entries(groupByCategory(expenseTransactions))
    .map(([name, value]) => ({ name, value }));

  // Monthly trend data (last 6 months)
  const monthlyData = getMonthlyTrend(transactions);

  return (
    <div className="dashboard">
      <div className="summary-cards">
        <div className="card income">
          <h3>Total Income</h3>
          <p className="amount">{formatCurrency(totals.income)}</p>
        </div>
        <div className="card expense">
          <h3>Total Expenses</h3>
          <p className="amount">{formatCurrency(totals.expense)}</p>
        </div>
        <div className={`card balance ${balance >= 0 ? 'positive' : 'negative'}`}>
          <h3>Balance</h3>
          <p className="amount">{formatCurrency(balance)}</p>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Expenses by Category</h3>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={(entry) => `${entry.name}: ${formatCurrency(entry.value)}`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="no-data">No expense data available</p>
          )}
        </div>

        <div className="chart-card">
          <h3>Monthly Trend</h3>
          {monthlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Line type="monotone" dataKey="income" stroke="#00C49F" strokeWidth={2} />
                <Line type="monotone" dataKey="expense" stroke="#FF8042" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="no-data">No trend data available</p>
          )}
        </div>
      </div>
    </div>
  );
}

function getMonthlyTrend(transactions) {
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthlyMap = {};

  transactions.forEach(transaction => {
    const date = new Date(transaction.date);
    const key = `${date.getFullYear()}-${date.getMonth()}`;
    const monthLabel = `${monthNames[date.getMonth()]} ${date.getFullYear()}`;
    
    if (!monthlyMap[key]) {
      monthlyMap[key] = { month: monthLabel, income: 0, expense: 0, timestamp: date.getTime() };
    }
    
    if (transaction.type === 'income') {
      monthlyMap[key].income += transaction.amount;
    } else {
      monthlyMap[key].expense += transaction.amount;
    }
  });

  return Object.values(monthlyMap)
    .sort((a, b) => a.timestamp - b.timestamp)
    .slice(-6);
}

export default Dashboard;