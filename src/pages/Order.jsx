import React from 'react'

const Order = ({ cart }) => {

    const total = cart.reduce((sum, item) => sum + Number(item.productprice) * item.qty, 0)


    return (
        <div>

            <ul>
                {cart.map((item) => (
                    <li key={item.id}> {item.productname}  {item.productprice}  <img src={item.img} alt={item.productname} />
                        <p>Item {item.qty}</p>
                    </li>


                ))}
            </ul>
            <p>total {total}</p>

        </div>
    )
}

export default Order