import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { ProductContext } from '../ProductContext'
import products from '../data/products'
function Products() {



  const { loadProduct } = useContext(ProductContext)

  return (
    <div className='px-4 py-4'>
      <ul className='grid grid-cols-5 '>
        {
          products.map((product) =>
            <li key={product.id} className='h-[300px] m-4 border border-black rounded-lg' >
              <Link to={`/productpage/${product.id}`} onClick={() => loadProduct(product)} >
                <img src={product.variants.var1.Img} className=' flex w-[300px] h-[200px] ' alt="product image" />
                <p className='px-1 text-gray-500'>
                  {product.variants.var1.name}
                </p>
                <p className='px-1 text-black text-2xl'>{product.variants.var1.cost}</p>
                <p className='  m-1 px-2 text-xs  text-black bg-gray-200 rounded-lg  w-[100px] h-[20px] '>Free Delievery</p>
              </Link>
            </li>)
        }
      </ul>

    </div>
  )
}

export default Products;

