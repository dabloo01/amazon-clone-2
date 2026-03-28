import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import Carts from './pages/Carts'
import ProductDetails from './pages/ProductDetails' // ✅ ADD
import Checkout from './components/Checkout'
import OrderSuccess from './components/OrderSuccess'

const App = () => {
  return (
    <>
      <Navbar/>

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/cart" element={<Carts/>} />

        {/* ✅ IMPORTANT */}
        <Route path="/product/:id" element={<ProductDetails/>} />
        <Route path="/checkout" element={<Checkout/>} />
  <Route path="/order-success" element={<OrderSuccess/>} />
      </Routes>
    </>
  )
}

export default App