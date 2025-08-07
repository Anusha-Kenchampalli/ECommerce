import { useState } from "react"

function AddToCart() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <div >
      {cartCount === 0 ? (
        <button
          className='border-1 rounded-sm p-1'
          onClick={() => setCartCount(1)}
        >
          Add to Cart
        </button>
      ) : (
        <div className="flex justify-center items-center mx-2 ">
          <button className="border-1 p-1 mr-2" onClick={() => setCartCount(prev => prev - 1)}>-</button>
          <div className="mr-2">{cartCount}</div>
          <button className="border-1 p-1 mr-2" onClick={() => setCartCount(prev => prev + 1)}>+</button>
        </div>
      )}
    </div>
  )
}

export default AddToCart