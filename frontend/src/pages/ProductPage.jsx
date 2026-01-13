import React, { useContext, useEffect, useState } from "react";
import { ProductContext } from "../ProductContext"
import { Link, useParams } from "react-router-dom";
import CartContext from "../CartContext";
import products from "../data/products";



function ProductPage() {
const {id}=useParams()
  const { addtoCart, isInCart } = useContext(CartContext)
  const { product, selectedVariant, loadProduct, selectVariant } =useContext(ProductContext)
const foundProduct=products.find(p=> p.id===Number(id) )
 
  useEffect(() => {
    loadProduct(foundProduct);;
  },[id])

  if (!selectedVariant) return null;

  const { Img, productdescription, name, subcat, cost }=selectedVariant

  const isAdded=isInCart(selectedVariant);

const variantsArray = Object.values(product.variants);

  return (

    /* Main Image */
    <div className="flex flex-row  items-center ">
      <div className="flex flex-col">
       <img className="w-[600px] h-[450px] px-8 py-10 m-10 " src={Img} alt={name} />
      

{/* Sub Images  */}

  ( 
    <div className="flex flex-row gap-16 px-18">
    
  { subcat.map((img,index)=>(
        
           <img onClick={()=>selectVariant({...selectedVariant,Img:img})} className="w-[100px] h-[100px] " key={index}  src={img} alt="kefkjfkj" />
       
        ))}
        
      </div>)
      


      </div>



     
    {/*  Product details */}
      <div className=" w-[400px]  m-8  flex flex-col p-6 gap-6">
        <div className="border border-gray-500 rounded-lg p-6 px-10 w-[600px] gap-4 flex flex-col ">
          <p  className=" text-2xl text-black">{name}</p>
          <p className="text-gray-400">{productdescription}</p>
          <p className="text-black">{cost}</p>
          <div className="flex gap-3">
            
            {
              variantsArray.map((item,index)=>
                <li key={index} className="list-none">
                  <img src={item.Img}     className="w-[150px] h-[150px]" onClick={()=>selectVariant(item)} alt="" />
                </li>
              )
            }
         
          </div>




        </div>



        <div>


          {!isAdded?
            (<button type="button" className=" border border-black rounded-lg text-black text-s p-3 m-1  " 
              onClick={() => 
              {
                addtoCart(selectedVariant)  
             }}>
                Add to Cart</button>) : (

              <Link to='/cart' >
                <button type="button" className="bg-green-300 border border-green-300 rounded-lg text-black text-s p-3 m-1 " >Go to cart</button>
              </Link>)}
        </div>

      </div>

    </div>


  )
}

export default ProductPage