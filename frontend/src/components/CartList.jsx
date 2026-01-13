import React, { useContext } from 'react'
import CartContext from '../CartContext'

function CartList() {
 const {cart,removeFromCart}=useContext(CartContext)

  return (
      <div>
           {cart.map((item) => (
        <div
          key={item.id}
          className="flex flex-row items-center p-4"
        >
          {item.Img && (
            <img
              className="w-[300px] h-[250px] px-4 py-4 m-4"
              src={item.Img}
              alt={item.name}
            />
          )}

          <div className="w-[400px] m-8 flex flex-col p-6 gap-6">
            <div className="border border-gray-500 rounded-lg p-6 px-10 w-[600px] gap-4 flex flex-col">
              <p className="text-2xl text-black">{item.name}</p>
              <p className="text-gray-400">{item.productdescription}</p>
          <p className="text-black">{item.cost}</p>
          <button type="button" className="bg-red-500 text-white w-[150px] p-2  flex items-center justify-center  border border-transparent rounded-lg" onClick={()=>{removeFromCart(item.id)}}>Remove from Cart</button>
            </div>
          </div>
        </div>
      ))}


    </div>
  )
}

export default CartList