import React, { Children, createContext, useEffect } from 'react'

export const MyFetchContext = createContext();
const Fetch = ({Children}) => {

  return (
    <MyFetchContext.Provider value={{products ,setProducts , fetchData}}>
      {Children}
    </MyFetchContext.Provider>
  )
}

export default Fetch
