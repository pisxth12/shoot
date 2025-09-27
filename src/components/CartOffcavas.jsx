import React, { useContext, useState } from 'react'
import { MyContext } from '../context/UseContext'

const CartOffcavas = () => {
    const {cartOpen , setCartOpen} = useContext(MyContext);
    const [addToCart, setAddToCart] = useState(false)
  return (
    <div>
        {cartOpen && (
            <div className='px-[15px] offcanvasCart fixed h-screen flex flex-col justify-between bg-white top-0 right-0 w-1/2 max-w-[400px] min-w-[399px]'>
       
        <div className="cartHeader mb-3">
             <div className=" flex items-center justify-between py-5">
                <h1 className='text-xl'>Your cart</h1>
                
                <i
                onClick={()=>setCartOpen(false)}
                className="fa-solid fa-xmark text-3xl cursor-pointer"></i>
            </div>
            <div className="header-content flex justify-between">
                <p style={{fontSize:"12px"}} className='text-graySHOOT'>PRODUCT</p>
                <p style={{fontSize:"12px"}} className='text-graySHOOT'>TOTAL</p>
            </div>
        </div>
        <hr />



        <div className="cartBody  max-h-[440px] h-full overflow-y-scroll scrollbar-hide">
    
    


        {/* content */}





        </div> 


        <hr />
        <footer className=' min-h-[150px]'>
            <div className="title flex justify-between items-center my-3">
                <h2 style={{fontSize:"12px"}}>Estimated total</h2>
                <h5 style={{fontSize:"10px"}} className=''>$100.00 USD</h5>
            </div>
            <div className="description mb-4">
                <p style={{fontSize:"8px"}}>Taxes, discounts and shipping calculated at checkout</p>
            </div>

           <div className="btn-content h-[45px]">
             <button style={{fontSize:"11px"}} className='text-center bg-black h-full text-white flex w-full items-center justify-center py-3 bottom-2 border-gray-100'>
                Check out
            </button>

           </div>

        </footer>

        
    </div>
        )}

    </div>
  )
}

export default CartOffcavas
