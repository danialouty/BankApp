import { useState } from "react";
import "./Main.css";
import AccountForm from "./AccountForm";

const initState = {
  accounts: [
    {
      id: 1,
      customerName: "Israa Othman",
      accountNumber: "123456",
      accountType: "Savings",
    },
    {
      id: 2,
      customerName: "Ahmad Zahran",
      accountNumber: "987654",
      accountType: "Student accounts",
    },
    {
      id: 3,
      customerName: "Sara Ali",
      accountNumber: "456789",
      accountType: "Current",
    },
    {
      id: 4,
      customerName: "Omar Khaled",
      accountNumber: "789123",
      accountType: "Savings",
    },
  ],
  numberOfAccounts: 4,
};

function handleAddAccount(newAccount) {
  setState((prevState) => ({
    ...prevState,
    accounts: [...prevState.accounts, newAccount],
    numberOfAccounts: prevState.numberOfAccounts + 1,
  }));
}

function Main() {
  const [state, setState] = useState(initState);

  return (
    <main className="main-container">
      <h2>Our Bank Accounts</h2>
      <p>Total Accounts: {state.numberOfAccounts}</p>
      <AccountForm onAddAccount={handleAddAccount} />

      <div className="accounts-container">
        {state.accounts.map((account) => (
          <div className="account-card" key={account.id}>
            <h3>{account.customerName}</h3>
            <p>Account Number: {account.accountNumber}</p>
            <p>Account Type: {account.accountType}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Main;
