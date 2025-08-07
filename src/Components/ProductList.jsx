
import { BarLoader } from 'react-spinners';
import AddToCart from './AddToCart';

function ProductList(props) {
  const {ProductList} = props



  return (
    <div>
      {ProductList == null ? <BarLoader className='justify-center'></BarLoader> : 
        <div className='flex flex-wrap justify-center'>
            {ProductList.map((product)=>{
                return <div className='flex flex-col justify-center p-2 items-center hover:shadow-2xl w-90 m-3 border-1 rounded-md border-amber-400 '
                key={product.id}>
                    <img className='size-50' src={product.image}/>
                    <div className='text-center'>
                        <h1 className=' mt-2  '>{product.title}</h1>
                        <h2 className='mt-4 mb-2'>${product.price}</h2>
                       <AddToCart/>
                       
                    </div>
                </div>
            })}
        </div>
        }
    </div>
  )
}

export default ProductList
