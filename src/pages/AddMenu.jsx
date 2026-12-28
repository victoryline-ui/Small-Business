import React from 'react'


const AddMenu = ({ addProduct, name, price, setName, setPrice, image, setImage }) => {

    const handleImageChange = (e) => {
        const file = e.target.files[0]
        if (!file) return
        const imageUrl = URL.createObjectURL(file)
        setImage(imageUrl)
    }



    return (
        <div className='flex justify-center items-center'>


            <form onSubmit={addProduct} className='w-full max-w-md bg-white border border-stone-200 p-6 rounded-xl shadow-sm flex flex-col gap-4 '>
                <input className='border border-stone-300 rounded-lg px-3 py-2 w-full bg-white text-stone-800 focus:outline-none focus:border-amber-800' type="text" placeholder='Product Name' value={name} onChange={(e) => setName(e.target.value)} />
                <input className='border border-stone-300 rounded-lg px-3 py-2 w-full bg-white text-stone-800 focus:outline-none focus:border-amber-800' type="text" placeholder='Product Price' value={price} onChange={(e) => setPrice(e.target.value)} />
                <input className='border border-stone-300 rounded-lg px-3 py-2 w-full bg-white text-stone-800 focus:outline-none focus:border-amber-800' type="file" accept="image/*" onChange={handleImageChange} />
                {image && <img src={image} alt="preview" />}
                <button className='bg-amber-900 text-white py-2 rounded-lg font-medium hover:bg-amber-800' type='submit'>Submit</button>
            </form>

        </div>
    )
}

export default AddMenu