
import './App.css'
import {Routes, Route, Navigate} from 'react-router-dom'
import Home from './Components/Home'
import ProductDetails from './Components/ProductDetails'
import PageNotFound from './Components/PageNotFound'
import CartItems from './Components/CartItems'


function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route path="/products/:id" element={<ProductDetails></ProductDetails>}></Route>
        <Route path="/home" element={<Navigate to="/" />}></Route>
        <Route path='/cart' element={<CartItems/>}></Route>
        <Route path="*" element={<PageNotFound></PageNotFound>}></Route>
      </Routes>
    </>
  )
}

export default App
