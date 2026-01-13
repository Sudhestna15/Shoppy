import { useContext } from "react"
import CartContext from "../CartContext"
import CartList from "../components/CartList";

function Cart() {
  const {cart}=useContext(CartContext)

  if(cart.length===0){
    return <p className="flex items-center justify-center m-4">No items added in the cart</p>
  }

  return (
  <div className="m-6 flex flex-col  items-center justify-center">
      <h1 className=" flex text-xl items-center justify-center">Cart items</h1>
      <CartList />
      
     </div>
  );
}


   
export default Cart