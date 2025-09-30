import React, { useContext, useEffect, useState } from "react";
import { Link, Links } from "react-router-dom";
import { MyContext } from "../context/UseContext";
import LeftBar from "./LeftBar";

const NavBar = ({ setSearchOpen}) => {
  const [leftOffcanvas , setLeftOffcanvas] = useState(false)
  const {setCartOpen} = useContext(MyContext);
  const {addToCart , productCart} = useContext(MyContext)
  console.log(productCart);
  

    useEffect(() => {
    if (leftOffcanvas) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [leftOffcanvas]);

  const [visible , setVisible] = useState(false)



  return (
    <nav className="relative">
      <div className="  px-5 md:px-14 flex justify-between  max-w-[1200px] mx-auto max-h-[85px] min-h-[64px] items-center">
        <div
         
          className="list text-3xl cursor-pointer lg:hidden"
        >
          {leftOffcanvas ? 
          <i 
          onClick={() => setLeftOffcanvas(false)}
          className="fa-solid fa-xmark"></i> 
          :
          <i 
          onClick={() => setLeftOffcanvas(true)} 
          


          

          className="fa-solid fa-bars"></i> }
          
        </div> 
       

        <div className="header-main flex  gap-5 items-center ">
          <Link to={"/"} className="logo w-[125px]">
            <img
              src="https://shoot-xyz.online/cdn/shop/files/shoot_1.jpg?v=1730025008&width=225"
              alt=""
            />
          </Link>
          <ul className="lg:block gap-5  my-auto hidden ">
            <Link to={"/"}
            className={`px-2 border-b-2`}>Shop</Link>
            <Link
            to={"https://www.instagram.com/shoot.xyz/"}
            className="px-2 text-graySHOOT">Contact</Link>
          </ul>
        </div>

        <div className="user-acction flex items-center text-2xl gap-3 cursor-pointer">
          <div onClick={() => setSearchOpen(true)} className="search group">
            <i className="fa-solid fa-magnifying-glass group-hover:scale-110"></i>
          </div>

          <div className="user-account hidden md:block group ">
            <Link to={"/authentication"}><i className="fa-regular fa-user group-hover:scale-110"></i></Link>
            
          </div>
          
          
          <div 
          onClick={()=>setCartOpen(true)}
          className="cart relative">
            <i className="fa-solid fa-cart-shopping"></i>
            {productCart.length > 0 &&(
              <span style={{fontSize:"10px"}} className="font-sans font-bold -top-1 left-4 bg-red-500 h-[20px] w-[20px] rounded-full absolute flex justify-center items-center text-white">
              {addToCart}
            </span>
            )

            }
          </div>
        </div>
      </div>
      <div className={`indent-0  z-50 lg:hidden fixed h-screen w-full bg-slate-500/10
              ${!leftOffcanvas ? "hidden" : "block"}
        `}>
           {leftOffcanvas && <LeftBar setLeftOffcanvas={setLeftOffcanvas} />}
        </div>
    </nav>
  );
};

export default NavBar;
