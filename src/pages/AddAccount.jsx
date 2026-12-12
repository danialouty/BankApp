import Header from "../components/Header";
import Footer from "../components/Footer";
import Form from "../components/Form";
import { useContext } from "react";
import BankContext from "../context/BankContext";

function AddAccount() {
  const { state, setState } = useContext(BankContext);
  const handleAdd = (newAccount) => {
    const updatedAccounts = [...state.accounts, newAccount];

    setState({
      accounts: updatedAccounts,
      numberOfAccounts: updatedAccounts.length,
    });
  };
  return (
    <div>
      <Header />
      <div className="order-1 lg:order-2">
        <Form onAdd={handleAdd} />
      </div>
      <Footer />
    </div>
  );
}

export default AddAccount;
