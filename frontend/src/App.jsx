import { useState } from 'react'
import { Route, Routes, Navigate } from 'react-router-dom';
import Chats from './pages/Chats.jsx'
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';

function App() {
const isAuth = () => !!localStorage.getItem("token");
  return (
    <div className='App'>
    <Routes>
       {/* <Route
        path="/"
        element={
          isAuth() ? <Navigate to="/chats" /> : <Navigate to="/login" />
        }
      /> */}
      <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/api/chats' element={<Chats/>}/>
    </Routes>
    </div>
  )
}

export default App
