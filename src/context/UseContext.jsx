import React, { createContext, useState } from 'react'
export const MyContext = createContext();
const UseContext = ({children}) => {
  const [cartOpen , setCartOpen] = useState(false)
  return (
    
    <MyContext.Provider value={{cartOpen ,setCartOpen}}>
        {children}
    </MyContext.Provider>
  )
}

export default UseContext
