import { useState, useEffect, useContext } from 'react'
import Categories from './Categories';
import ProductList from './ProductList';
import basicOps from '../Utility/basicOps';
import { Link } from 'react-router-dom';
import { PageContainer } from '../Context/PageContextProvider';
import { useDarkMode } from '../Context/DarkModeContextProvider';
import LightIcon from '../assets/LightIcon';
import DarkIcon from '../assets/DarkIcon';

function Home() {
    const [products, setProducts] = useState(null)
    const [searchTerm, setSearchTerm] = useState("");
    const [sortProducts, setSortProducts] = useState(0);
    const [categories, setCategories] = useState(null);
    const [currentCategory, setCurrCategory] = useState("All Categories");


    const {pageNum, setPageNum , pageSize} = useContext(PageContainer)
    const {darkMode,toggleDarkMode} = useDarkMode();
   
    //https://fakestoreapi.in/api/products

    function handleInput(event){
      setSearchTerm(event.target.value);
      setPageNum(1);
    }

    
  
    function fetchDetails(){
        async function fn(){
            const response = await fetch("https://fakestoreapi.in/api/products");
            const productsData = await response.json();
            setProducts(productsData.products)
            console.log(productsData)
        }
        fn();
     
    };

    useEffect(fetchDetails,[]); // This fetchDetails will render only after first render

    //Categories Technique
     function fetchCategoryDetails(){
        async function fn(){
            const response = await fetch("https://fakestoreapi.in/api/products/category");
            const categoriesData = await response.json();
            setCategories(categoriesData.categories)
            console.log(categoriesData)
        }
        fn();
        
    };

    useEffect(fetchCategoryDetails, []);

   
    
    let objects = basicOps(products, searchTerm, sortProducts, currentCategory,pageNum, pageSize)
    if(objects==undefined){
      return;
    }
    let filteredGroupByArr = objects.filteredGroupByArr;
    let totalPages = objects.totalPages;

  return (
    <div>
      <header className='flex justify-center items-center w-full h-15 bg-gray-300 '>
        <input type='text' 
        className='border-1 rounded-md w-80 h-8 bg-white border-indigo-500/50 p-2'
        onChange={handleInput}
        value={searchTerm}
        placeholder='Search Elements' />

        <div className='flex ml-2 mr-2'>
          <svg xmlns="http://www.w3.org/2000/svg" onClick={()=> setSortProducts(1)} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-8 bg-white rounded-lg ml-2 mr-2">
              <path strokeLinecap="round" strokeLinejoin="round" d="m15 11.25-3-3m0 0-3 3m3-3v7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
          <svg xmlns="http://www.w3.org/2000/svg" onClick={()=> setSortProducts(-1)} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-8 bg-white rounded-lg ml-2 mr-2">
              <path strokeLinecap="round" strokeLinejoin="round" d="m9 12.75 3 3m0 0 3-3m-3 3v-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
        </div>

        <div className='flex mx-3'>
          <Link className='mr-3' to='/'>Home</Link>
          <Link to='/cart'>Cart</Link>
        </div>

        <div className='flex ml-4 '>
          {darkMode ? <button onClick={toggleDarkMode}><LightIcon/></button> : 
          <button onClick={toggleDarkMode}><DarkIcon/></button>}
        </div>

      </header>

      <div className=' bg-gray-400  h-11'>
       <Categories categories={categories} setCurrCategory={setCurrCategory} setPageNum={setPageNum}></Categories>
       
      </div>
    <div className={darkMode? 'dark' : ''}>
        <main className='flex flex-wrap justify-center items-center min-w-60 bg-white text-black dark:bg-gray-900 dark:text-white'>
        <ProductList ProductList={filteredGroupByArr} ></ProductList>
        <div className='flex justify-center'>

         <svg xmlns="http://www.w3.org/2000/svg" onClick={()=>{
          if(pageNum>1){
            setPageNum(pageNum-1);
            
          }
         }} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 9-3 3m0 0 3 3m-3-3h7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
               <div>{pageNum}</div>

          <svg xmlns="http://www.w3.org/2000/svg" onClick={()=>{
          if(pageNum<totalPages){
            setPageNum(pageNum+1);
          }
        }} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="m12.75 15 3-3m0 0-3-3m3 3h-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>



      </div>
        </main>
    </div>

    </div>
  )
}

export default Home
