import React, { createContext, useState } from 'react'


export const ProductContext=createContext()

export function ProductProvider({children}) {
    const [product,setProduct]=useState(null)
  const [selectedVariant, setSelectedVariant] = useState(null);

  const loadProduct = (productData) => {
    setProduct(productData)
    setSelectedVariant(productData?.variants?.var1 || null)
  }

  const selectVariant = (variant) => {
  setSelectedVariant(variant)
}

  return (
    <ProductContext.Provider value={{product,setProduct,selectedVariant,loadProduct,selectVariant}}>
        {children}
    </ProductContext.Provider>
  )
}

