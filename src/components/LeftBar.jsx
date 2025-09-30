import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './css/style.css'
const LeftBar = ({setLeftOffcanvas}) => {
   const [visible , setVisible] = useState(false)

   const handleOpen = () =>{
    setVisible(true);
    setTimeout(() => {
      setLeftOffcanvas(false)
    }, 1000);

   }
  return (
    <div 
    
    className={`inset-0  flex  z-50  transition-opacity transition_left_offcanvas  
    ${setVisible ? "opacity-100 ": "opacity-0"}
    `}
    >
        <div className="offcanvas  bg-white w-full  h-[670px] md:w-1/2 flex flex-col justify-between ">
         <nav className='mt-5'>
            <ul className='flex flex-col text-xl'>
                <Link onClick={()=>setLeftOffcanvas(false)} to={"/"} className='px-5 py-2 slate_stand slate_stand_hover'>Shop</Link>
                <Link to={"https://www.instagram.com/shoot.xyz/"} className='px-5 py-2 slate_stand_hover'>Contact</Link>
            </ul>
         </nav>
           

           {/* login */}
          <ul className=''>
            <li  className=' flex p-5 gap-3  py-5 bg-slate-100'>
              <Link to={"/authentication"} 
              onClick={()=>setLeftOffcanvas(false)}
              
              className="login flex items-center cursor-pointer ">
              <i className="fa-regular fa-user text-xl"></i>
              <h5>Log in</h5>
              </Link>
            </li>
          </ul> 
        </div>
        <div 
        onClick={handleOpen}
        className="none-content w-0 md:w-1/2 bg-slate-400/25 cursor-pointer">
        </div>
    </div>
  )
}

export default LeftBar
