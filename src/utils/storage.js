export const saveTransactions = (transactions) => {
  localStorage.setItem('transactions', JSON.stringify(transactions));
};

export const getTransactions = () => {
  const data = localStorage.getItem('transactions');
  return data ? JSON.parse(data) : [];
};

export const saveBudgets = (budgets) => {
  localStorage.setItem('budgets', JSON.stringify(budgets));
};

export const getBudgets = () => {
  const data = localStorage.getItem('budgets');
  return data ? JSON.parse(data) : [];
};