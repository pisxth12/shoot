import React, { useContext, useEffect, useState } from 'react'
import { MyContext } from '../context/UseContext'
import Chekout from './Chekout';
import { Link, useNavigate } from 'react-router-dom';

const CartOffcavas = () => {
    const {cartOpen , setCartOpen} = useContext(MyContext);
    const [modalCheckOut , setModalCheckOut] = useState(false)
    const {productCart , totalPrice, addProduct , decreaseQty , handleDelete} = useContext(MyContext);
    const navigate = useNavigate();



  return (
    <div>
        {cartOpen && (
            <div className='offcanvasCart  fixed top-0 right-0 flex z-50'>
                <div 
                    onClick={()=>setCartOpen(false)}
                    className="cursor-pointer none-space bg-slate-400/40 w-screen">
                    
                </div>

                <div className='px-[15px]  h-screen flex flex-col justify-between bg-white  w-1/2 max-w-[400px] min-w-[399px]'>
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

                  {productCart.length > 0 ?  (
                     productCart.map((pCart,index)=>(
                         <div key={index} className="product flex gap-4 items-center  p-4 border-b border-gray-200 h-[145px]  ">
                                    <div className="product-preview max-w-[90px] ">
                                        <img
                                        src={pCart.image1}
                                        alt="product"
                                        className="w-full h-auto object-cover rounded-md"
                                        />
                                    </div>

                                    <div className="product-info flex flex-col justify-between px-2">
                                        <a
                                        href="#"
                                        className="text-sm font-medium hover:underline font-sans"
                                        style={{ fontSize: "13px" }}
                                        >
                                        {pCart.name}
                                        </a>
                                        <p style={{fontSize:"14px"}} className="text-gray-600 font-sans">Size: M</p>


                                        <div className="product-count flex items-center mt-2">
                                        <div className="quantity-product font-serif grid  grid-cols-3 gap-2 px-4 py-1 border border-gray-300 rounded-full bg-gray-100 w-full">
                                            <button 
                                            onClick={()=>decreaseQty(pCart.id)}
                                            className="text-lg flex justify-center hover:bg-gray-200 rounded">-</button>
                                            <p className=" flex justify-center">{pCart.quantity}</p>
                                            <button 
                                            onClick={()=>addProduct(pCart)}
                                            className="text-lg flex justify-center hover:bg-gray-200 rounded">+</button>
                                        </div>

                                        </div>
                                    </div>

                                    <div className="price flex flex-col justify-between h-full ">
                                        <div style={{fontSize:"13px"}} className="price text-graySHOOT font-semibold text-right">
                                               ${(pCart.price*pCart.quantity).toFixed(2)}
                                            </div>
                                            <div 
                                            onClick={()=>handleDelete(pCart.id)}
                                            className="delete cursor-pointer p-2 rounded-full ">
                                                    <i className="fa-solid fa-trash text-gray-700"></i>
                                            </div>
                                    </div>
                    </div>
                     ))

                  ):(
                    <div className="empty flex justify-center flex-col items-center h-full p-3">
                       <h1>Your cart is empty</h1>
                       <button 
                       onClick={()=>{navigate("/");setCartOpen(false)}}
                       className='w-full h-[45px] bg-black text-white flex justify-center my-3  items-center font-bold'>Continue shopping</button>
                       <p className='text-xl'>Have an account?</p>
                       <p className='text-graySHOOT mt-4 px-2'>
                        <Link to={"/authentication"} onClick={()=>setCartOpen(false)} className={`border-b-2 border-black text-black me-4 transition-opacity opacity-100 duration-500 `} >Log in</Link> 
                        to check out faster.</p>
                    </div>
                    )
                }

                </div> 
                <hr />
                <footer className=' min-h-[150px]'>
                    <div className="title flex justify-between items-center my-3">
                        <h2 style={{fontSize:"12px"}}>Estimated total</h2>
                        <h5 style={{fontSize:"10px"}} className='total'>
                            
                            ${totalPrice.toFixed(2)} USD</h5>
                    </div>
                        <div className="description mb-4">
                            <p style={{fontSize:"8px"}}>Taxes, discounts and shipping calculated at checkout</p>
                        </div>

                    <div className="btn-content h-[45px]">
                        <button 
                        onClick={()=>setModalCheckOut(true)}
                        style={{fontSize:"11px"}} className='text-center bg-black h-full text-white flex w-full items-center justify-center py-3 bottom-2 border-gray-100'>
                            Check out
                        </button>
                        {productCart &&
                          
                          modalCheckOut && (
                                    <Chekout setModalCheckOut={setModalCheckOut}/>
                        )}
                    </div>

                </footer>
            </div>
            </div>
        )}

    </div>
  )
}

export default CartOffcavas
