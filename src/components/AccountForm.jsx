import { useState } from 'react';

function AccountForm({ onAddAccount }) {
  const [customerName, setCustomerName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountType, setAccountType] = useState('Savings');

  function handleSubmit(e) {
    e.preventDefault();

    const newAccount = {
      id: Date.now(),
      customerName,
      accountNumber,
      accountType
    };

    onAddAccount(newAccount);

    setCustomerName('');
    setAccountNumber('');
    setAccountType('Savings');
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add New Account</h3>

      <input
        type="text"
        placeholder="Customer Name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Account Number"
        value={accountNumber}
        onChange={(e) => setAccountNumber(e.target.value)}
        required
      />

      <select
        value={accountType}
        onChange={(e) => setAccountType(e.target.value)}
      >
        <option value="Savings">Savings</option>
        <option value="Current">Current</option>
        <option value="Student accounts">Student accounts</option>
      </select>

      <button type="submit">Add Account</button>
    </form>
  );
}

export default AccountForm;