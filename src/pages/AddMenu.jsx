import React from 'react'


const AddMenu = ({ addProduct, name, price, setName, setPrice, image, setImage }) => {

    const handleImageChange = (e) => {
        const file = e.target.files[0]
        if (!file) return
        const imageUrl = URL.createObjectURL(file)
        setImage(imageUrl)
    }

    return (
        <div>


            <form onSubmit={addProduct}>
                <input type="text" placeholder='Product Name' value={name} onChange={(e) => setName(e.target.value)} />
                <input type="text" placeholder='Product Price' value={price} onChange={(e) => setPrice(e.target.value)} />
                <input type="file" accept="image/*" onChange={handleImageChange} />
                {image && <img src={image} alt="preview" />}
                <button type='submit'>Submit</button>
            </form>

        </div>
    )
}

export default AddMenu