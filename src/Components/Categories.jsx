

function Categories(props) {
  const {categories, setCurrCategory, setPageNum} = props
  return (
    <div>
       {categories==null ? "" : 
        <div className='flex justify-end items-center'>

           <button 
           className='border-1 rounded-sm mx-3 px-1 my-2 p-1'
           onClick={()=>{
            setCurrCategory("All Categories")
            setPageNum(1)
           }}>All Categories</button>

          {categories.map((Category)=>{
            return <div>
              <button 
              className='border-1 rounded-sm mx-3 p-1 my-1'
              onClick={()=>{
                setCurrCategory(Category)
                 setPageNum(1)
              }}>{Category}</button>
            </div>
        })}
        </div>}
    </div>
  )
}

export default Categories
