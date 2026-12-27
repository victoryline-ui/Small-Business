import React from 'react'


const Menu = ({ productsItem, addToCart, cart }) => {



    return (
        <div>

            <ul>
                {productsItem.map((item) => {
                    const cartItem = cart.find((items) => items.id === item.id)
                    return (
                        <li key={item.id}> {item.productname} {item.productprice} <img src={item.productname} alt="" />
                            <p>in cart {cartItem?.qty || 0}</p>
                            <button onClick={() => addToCart(item)}>Add to Order</button>

                        </li>
                    )
                })}
            </ul>
        </div>
    )
}

export default Menu