import React from 'react'


const Menu = ({ productsItem }) => {
    return (
        <div>

            <ul>
                {productsItem.map((item) => (
                    <li key={item.id}>{item.productname} {item.productprice} <img src={item.img} alt="" /></li>

                ))}
            </ul>
        </div>
    )
}

export default Menu