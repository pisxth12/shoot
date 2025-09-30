import React, { createContext, useEffect, useState } from 'react'
export const MyContext = createContext();
const UseContext = ({children}) => {
  const [cartOpen , setCartOpen] = useState(false)
  const [modalOpen , setModalOpen] = useState(false);
  const [addToCart , setAddToCart] = useState(0)
  const [productCart,setProductCart] = useState([])
  

  const addProduct = (product)=>{
    setAddToCart(prev=>prev+1)
    setProductCart(productCart=>{
      const existing = productCart.find(p=>p.id === product.id);
      if(existing){
        return productCart.map(p=>
          p.id=== product.id ? {...p, quantity:p.quantity +1} : p
        )
      }else{
        return [...productCart, {...product, quantity : 1}]
      }
    })

  }

  const decreaseQty =(id)=>{
    setProductCart(productCart =>
      productCart.map(p=>p.id === id? {...p, quantity:p.quantity>1 ? p.quantity-1:1} : p)
    )
  }

  const handleDelete=(id)=>{
    setProductCart(prev=>prev.filter(p=>p.id !== Number(id)))
  }


    const totalPrice = productCart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
        }, 0);

  return (
    
    <MyContext.Provider value={{cartOpen ,setCartOpen , modalOpen , setModalOpen ,setAddToCart ,addToCart ,addProduct ,productCart,decreaseQty , handleDelete , totalPrice}}>
        {children}
    </MyContext.Provider>
  )
}

export default UseContext
