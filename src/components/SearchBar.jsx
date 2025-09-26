import React, { useEffect, useState } from 'react'

const SearchBar = ({setSearchOpen}) => {
  const  [visible , setVisible] = useState(false);


  useEffect(()=>{
    setVisible(true);
  },[])



  const handleClose =  () =>{
    setVisible(false);
    setTimeout(() => {
      setSearchOpen(false)
    }, 100);
  }
  return (
    <div className="search-bar   fixed inset-0">
      <div 
      className={`input-content px-2 flex h-[65px] items-center bg-white gap-3 my-auto relative z-10 transition-all duration-300 `}>
        <input
        type="text"
        placeholder="Search"
        className="border-2 px-3 py-2 border-black w-full 
             focus:outline-none focus:ring-1 focus:ring-black"
        onChange={(e) => onSearch(e.target.value)}
      />

       <div
       onClick={handleClose}
       className="close-content text-3xl  cursor-pointer">
        <i className="fa-solid fa-xmark"></i>
      </div>
      </div>
      <div 
      onClick={handleClose}
      className="bg-gray-800/50 h-full ">
      </div>
     
    </div>
  )
}

export default SearchBar
