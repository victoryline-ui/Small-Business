import React from 'react'
import { useState } from 'react';

const Menu = ({ productsItem, addToCart, cart }) => {
    const [search, setSearch] = useState("");

    const filtered = productsItem.filter((item) => item.productname.toLowerCase().includes(search.toLowerCase()))



    return (
        <div className=' flex flex-col gap-6'>
            <input className='w-full max-w-md border border-stone-300 rounded-lg px-4 py-2 bg-white text-stone-800 focus:outline-none focus:border-amber-800' type="text" placeholder='SearchFood' value={search} onChange={(e) => setSearch(e.target.value)} />


            <ul className='bg-white border border-stone-200 rounded-xl shadow-sm p-4 flex flex-col gap-2'>

                {filtered.length === 0 ? (
                    <p className='text-center text-stone-500 py-10'>No Search Found</p>
                ) :
                    filtered.map((item) => {
                        const cartItem = cart.find((items) => items.id === item.id)
                        return (
                            <li key={item.id} className='text-stone-600 font-medium'> {item.productname} {item.productprice} <img className='w-full h-40 object-cover rounded-lg bg-stone-200' src={item.img} alt="" />
                                <p>in cart {cartItem?.qty || 0}</p>
                                <button className='mt-auto bg-amber-900 text-white py-2 rounded-lg font-medium hover:bg-amber-800' onClick={() => addToCart(item)}>Add to Order</button>

                            </li>
                        )
                    })}
            </ul>
        </div>
    )
}

export default Menu