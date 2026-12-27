import React from 'react'

const Order = ({ cart, removeFromCart, decreaseQty, addQty }) => {

    const total = cart.reduce((sum, item) => sum + Number(item.productprice) * item.qty, 0)


    return (
        <div>

            <ul>
                {cart.map((item) => (
                    <li key={item.id}> {item.productname}  {item.productprice}  <img src={item.img} />
                        <p>Item {item.qty}</p>
                        <button onClick={() => removeFromCart(item.id)}>x</button>
                        <button onClick={() => decreaseQty(item.id)}>-</button>
                        <button onClick={() => addQty(item.id)}>+</button>
                    </li>


                ))}
            </ul>
            <p>total {total}</p>

        </div>
    )
}

export default Order