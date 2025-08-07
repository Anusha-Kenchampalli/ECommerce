export default function basicOps(products, searchTerm, sortProducts, currentCategory, pageNum,pageSize ){

    if(products==null){
        return;
    }
    //Searching Technique --> Hiding unwanted elements
    let filteredProducts = products; // create a copy of original products in state variable
    
    if(searchTerm != ""){
      filteredProducts = filteredProducts.filter((product)=>{
        let lowerTitle = product.title.toLowerCase();
        let lowerSearchTerm = searchTerm.toLocaleLowerCase();
        return lowerTitle.includes(lowerSearchTerm);
      })
    }

    // Sorting Technique --> Re-arranging the elements
    let filteredSortedproducts = filteredProducts
    if(sortProducts !== 0){
      if(sortProducts==1){
        filteredSortedproducts = filteredSortedproducts.sort(ascendingOrder)
      }
      else{
        filteredSortedproducts = filteredSortedproducts.sort(descendingOrder)
      }
    }

    //Group by categories
    let filteredGroupByArr = filteredSortedproducts
    if(currentCategory!=="All Categories"){
      filteredGroupByArr = filteredGroupByArr.filter((product)=>{
        return product.category == currentCategory;
      })
      
    }

    //Pagination
    let totalPages= filteredGroupByArr.length/pageSize;
    let startInd= (pageNum-1)* pageSize;
    let endInd= startInd + pageSize;
    filteredGroupByArr = filteredGroupByArr.slice(startInd, endInd);


    return {filteredGroupByArr, totalPages}
}


//Sorting Technique for Ascending order
function ascendingOrder(product1, product2){
    if(product1.price> product2.price){
      return 1;
    }
    else{
      return -1;
    }
}

// Sorting Technique for Descending Order
function descendingOrder(product1, product2){
    if(product1.price < product2.price){
      return 1;
    }
    else{
      return -1;
    }
}
