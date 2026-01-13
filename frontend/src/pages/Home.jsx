
import homeimage from '../assets/homeimage.jpg'
import Products from '../components/Products'
function Home() {
  return (
    <div className=''>
<div className='w-full  '>
    <img src={homeimage}  className='w-full h-auto' />
</div>
<Products/>

    </div>
  )
}

export default Home