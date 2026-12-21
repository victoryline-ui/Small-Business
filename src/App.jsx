import { useState } from 'react'
import './index.css'

import { Routes, Route, Link } from 'react-router-dom'
import Menu from './pages/Menu'
import Home from './pages/Home'
import Order from './pages/Order'
import AddMenu from './pages/AddMenu'

function App() {

  const [productsItem, setProduct] = useState([])
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [image, setImage] = useState(null);

  const addProduct = (e) => {
    e.preventDefault()
    const product = {
      id: Date.now(),
      productname: name,
      productprice: price,
      img: image
    }
    setProduct([...productsItem, product])


    setName("")
    setPrice("")
    setImage(null)
  }

  console.log(productsItem)


  return (
    <>
      <div>
        <nav >
          <Link to="/">Home</Link>
          <Link to="menu" >Menu</Link>
          <Link to="order">Order</Link>
          <Link to="addmenu">AddMenu</Link>
        </nav>

        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='menu' element={<Menu productsItem={productsItem} />}></Route>
          <Route path='order' element={<Order />}></Route>
          <Route path='addmenu' element={<AddMenu setImage={setImage}
            image={image} productsItem={productsItem} addProduct={addProduct}
            name={name} setName={setName} price={price} setPrice={setPrice} />}></Route>

        </Routes>

      </div>
    </>
  )
}

export default App
