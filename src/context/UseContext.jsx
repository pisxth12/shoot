import React, { createContext, useState } from 'react'
export const MyContext = createContext();
const UseContext = ({children}) => {
  const [listOpen , setListOpen] = useState(false)
  return (
    
    <MyContext.Provider value={{listOpen}}>
        {children}
    </MyContext.Provider>
  )
}

export default UseContext
