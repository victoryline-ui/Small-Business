import React from 'react'


const Menu = ({ productsItem, addToCart }) => {
    return (
        <div>

            <ul>
                {productsItem.map((item, index) => (
                    <li key={item.id}> {item.productname} {item.productprice} <img src={item.img} alt="" />
                        <button onClick={() => addToCart(item)}>Add to Order</button>
                    </li>


                ))}
            </ul>
        </div>
    )
}

export default Menu