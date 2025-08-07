import { createContext,  useState } from "react"

export const PageContainer = createContext();

 function PageContextProvider({children}) {
    const [pageNum, setPageNum] = useState(1);
    const pageSize=6
  return (
    <div>
      <PageContainer.Provider value={{
        pageNum, 
        pageSize, 
        setPageNum}}>
        {children}
      </PageContainer.Provider>
    </div>
  )
}


export default PageContextProvider