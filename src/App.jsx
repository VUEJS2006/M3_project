import React from 'react'
import ProductList from './pages/ProductList'
import ProductCreate from './pages/ProductCreate'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import ProductUpdate from './pages/ProductUpdate';
import ProductDelete from './pages/ProductDelete';
import Login from './pages/Login';
import Register from './pages/Register';
const App = () => {
  return (
    <BrowserRouter>
      <div className="max-w-4xl mx-auto p-6">
        <Routes>
          <Route path='/' element={<ProductList />} />
          <Route path='/product/create/' element={<ProductCreate />} />
          <Route path='/product/update/' element={<ProductUpdate />} />
          <Route path='/login/' element={<Login />} />
          <Route path='/register/' element={<Register />} />
        </Routes>
        <ToastContainer />
      </div>
    </BrowserRouter>
  )
}

export default App