import React from 'react'

const Order = ({ cart, removeFromCart, decreaseQty, addQty }) => {
    const total = cart.reduce((sum, item) => sum + Number(item.productprice) * item.qty, 0)

    return (
        <div className='max-w-2xl mx-auto flex flex-col gap-4'>
            <ul className='flex flex-col gap-3'>
                {cart.map((item) => (
                    <li
                        key={item.id}
                        className='bg-white border border-stone-200 p-4 rounded-xl shadow-sm flex items-center justify-between gap-4'
                    >
                        {/* Left side: Image + Name & Price */}
                        <div className='flex items-center gap-3'>
                            <img
                                src={item.img}
                                alt={item.productname}
                                className='w-16 h-16 object-cover rounded-lg bg-stone-200'
                            />
                            <div className='flex flex-col'>
                                <span className='font-semibold text-stone-800'>
                                    {item.productname}
                                </span>
                                <span className='text-sm text-stone-500'>
                                    ₱{item.productprice}
                                </span>
                            </div>
                        </div>

                        {/* Right side: Quantity controls + Remove */}
                        <div className='flex items-center gap-2'>
                            <button
                                className='px-3 py-1 bg-stone-200 text-stone-800 rounded hover:bg-stone-300'
                                onClick={() => decreaseQty(item.id)}
                            >
                                -
                            </button>

                            <span className='w-6 text-center font-medium text-stone-800'>
                                {item.qty}
                            </span>

                            <button
                                className='px-3 py-1 bg-stone-200 text-stone-800 rounded hover:bg-stone-300'
                                onClick={() => addQty(item.id)}
                            >
                                +
                            </button>

                            <button
                                className='ml-2 px-3 py-1 bg-stone-700 text-white rounded hover:bg-stone-900'
                                onClick={() => removeFromCart(item.id)}
                            >
                                x
                            </button>
                        </div>
                    </li>
                ))}
            </ul>

            <div className='bg-white border border-stone-200 p-4 rounded-xl shadow-sm flex items-center justify-between font-bold text-lg text-amber-900'>
                <span>Total</span>
                <span>₱{total}</span>
            </div>
        </div>
    )
}

export default Order