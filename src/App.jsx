import { useState } from 'react'
import './index.css'

import { Routes, Route, Link } from 'react-router-dom'
import Menu from './pages/Menu'
import Home from './pages/Home'
import Order from './pages/Order'
import AddMenu from './pages/AddMenu'


function App() {

  const [productsItem, setProduct] = useState([])

  //ito yung ang usestate na pag ADD ng Item
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [image, setImage] = useState(null);


  const [cart, setCart] = useState([])





  const addToCart = (product) => {
    const existingItem = cart.find((c) => c.id === product.id)
    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  }


  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id))
  }

  const decreaseQty = (id) => {
    const remove = cart.find((c) => c.id === id)

    if (remove.qty === 1) {
      removeFromCart(id)
    } else {
      setCart(cart.map((item) =>
        item.id === id ? {
          ...item, qty: item.qty - 1
        }
          : item
      ))
    }

  }

  const addQty = (id) => {
    const remove = cart.find((c) => c.id === id)

    setCart(cart.map((item) =>
      item.id === id ? {
        ...item, qty: item.qty + 1
      }
        : item
    ))


  }

  const addProduct = (e) => {
    e.preventDefault()
    if (!name.trim() || !price.trim() || !image) {
      alert("Please fill in all fields.")
      return;
    }
    if (Number(price) <= 0) {
      alert("Price must be greater than 0.")
      return
    }

    const product = {
      id: Date.now(),
      productname: name,
      productprice: price,
      img: image,
      qty: 1
    }

    setProduct([...productsItem, product])

    setName("")
    setPrice("")
    setImage(null)
  }

  console.log(productsItem)
  console.log(addToCart)

  return (
    <>
      <div className='min-h-screen bg-stone-100 text-stone-800 flex flex-col'>
        <nav className='bg-white border-b border-stone-200 shadow-sm px-6 py-4 flex items-center justify-between text-xl font-bold text-amber-900'>

          <Link className='flex items-center gap-6 text-stone-600 font-medium' to="/">Home</Link>
          <Link className='flex items-center gap-6 text-stone-600 font-medium' to="menu" >Menu</Link>
          <Link className='flex items-center gap-6 text-stone-600 font-medium' to="order">Order</Link>
          <Link className='flex items-center gap-6 text-stone-600 font-medium' to="addmenu">AddMenu</Link>

        </nav>

        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='menu' element={<Menu productsItem={productsItem} addToCart={addToCart} cart={cart} />}></Route>
          <Route path='order' element={<Order cart={cart} decreaseQty={decreaseQty} removeFromCart={removeFromCart} addQty={addQty} />}></Route>
          <Route path='addmenu' element={<AddMenu setImage={setImage}
            image={image} productsItem={productsItem} addProduct={addProduct}
            name={name} setName={setName} price={price} setPrice={setPrice} />}></Route>

        </Routes>

      </div>
    </>
  )
}

export default App
