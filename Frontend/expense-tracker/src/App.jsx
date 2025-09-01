import React from 'react'

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom"
import Login from './pages/Auth/Login'
import SingUp from './pages/Auth/SingUp'
import Home from './pages/Dashboard/Home'
import Expense from './pages/Dashboard/Expense'
import Income from './pages/Dashboard/Income'
import UserProvider from './context/userContext'
import {Toaster} from "react-hot-toast"

const App = () => {
  return (
    <UserProvider>
      <div>
        <Router>
          <Routes>
            <Route path='/' element={<Root />} />
            <Route path='/login' ecaxt element={<Login />} />
            <Route path='/signUp' ecaxt element={<SingUp />} />
            <Route path='/dashboard' ecaxt element={<Home />} />
            <Route path='/expense' ecaxt element={<Expense />} />
            <Route path='/income' ecaxt element={<Income />} />
          </Routes>
        </Router>
      </div>
      
      <Toaster
      toastOptions = {{
        className:"",
        style:{
          fontSize:"13px"
        },
      }}
      />
    </UserProvider>
  )
}

export default App;

const Root = () => {
  //check is token exists in localstorage
  const isAuthenticated = !!localStorage.getItem("token")
  //redirect to dashboard if authenticated. otherwise to login 
  return isAuthenticated ? (
    <Navigate to="/dashboard" />
  ) : (
    <Navigate to="/login" />
  );
};