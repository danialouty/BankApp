import { Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import AddAccount from './pages/AddAccount';
import Home from './pages/Home'
import AccountsContext from './context/AccountsContext';
import api from 'app.js'

function App() {
  const fetchAccounts = async () => {
    try {
      const response = await api.get("/accounts");

      const accountsList = response?.data ? response.data : [];

      return {
        accounts: accountsList.length > 0 ? accountsList : "There is no account right now",
        numberOfAccounts: accountsList.length
      }
    } catch (err) {
      alert(err)
      return {
        accounts: "There is no account right now",
        numberOfAccounts: 0

      }
    }
  }

  const [state, setState] = useState(fetchAccounts);

  return (
    <>
      <AccountsContext.Provider value={{ state, setState }}>
        <Routes>
          <Route path='/' element={<Home />} />

          <Route path='/add-account' element={<AddAccount />} />
        </Routes>
      </AccountsContext.Provider>
    </>
  )
}

export default App