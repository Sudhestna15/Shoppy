
import { Link } from "react-router-dom";

function Navbar() {
  return (
   <nav className='sticky top-0 z-50 bg-gray-100  text-black px-8 py-4 flex items-center justify-center '>

<ul className="  flex  items-center  justify-center gap-6">
    <li className='hover:text-gray-500 '>
        <Link to='/' >
        Home
        </Link>
    </li>
 <li className='hover:text-gray-500 '>
        <Link to='/cart' >
    Cart
        </Link>
    </li>

</ul>

   </nav>
  )
}

export default Navbar