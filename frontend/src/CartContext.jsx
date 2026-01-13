
import React, { createContext, useEffect, useState } from 'react'

export const CartContext=createContext()

export function CartProvider({children}) {
  
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    try {
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      return [];
    }
  
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);
      function addtoCart(product){
        setCart([...cart,product])
    }

    function isInCart(p){
  
  return cart.some(item => item.id === p.id);
}
  function removeFromCart(id) {
    setCart(prev=>prev.filter(item=>item.id!==id))

  }
  
  return (
  <CartContext.Provider value={{cart,setCart,addtoCart,isInCart,removeFromCart}}>

    {children}
  </CartContext.Provider>
  )
}

export default CartContext