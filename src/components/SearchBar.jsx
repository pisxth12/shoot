import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

const  API_URL = `http://localhost:8080/api/products`
const SearchBar = ({setSearchOpen}) => {
  const  [visible , setVisible] = useState(false);
  const [products , setProducts] = useState([]);
  const [query , setQuery] = useState("");
  const [filteredProduct , setFilteredProduct] = useState([]);


  async function fetchSearchProducts() {
    try{
      const res = await axios.get(API_URL);
      setProducts(res.data.data);
      // setFilteredProduct(res.data.data)
    }catch(err){
      console.log("Fetch search error" ,err);
    } 
  }

  const onSearch = (e)=>{
    const value = e.target.value;
    setQuery(value);
    if(value.trim()===""){
      setFilteredProduct(products)
    }else{
      const result = products.filter((p)=>p.name.toLowerCase().includes(value.toLowerCase()));
       setFilteredProduct(result);
    };
  }
  
  useEffect(()=>{
    fetchSearchProducts();
    setVisible(true);
  },[])

  const handleClose =  () =>{
    setVisible(false);
    setTimeout(() => {
      setSearchOpen(false)
    }, 100);
  }
  return (
    <div className="search-bar fixed inset-0  ">
      <div 
      className={`input-content px-2 flex h-[65px] bg-white items-center justify-center gap-3 my-auto relative z-10 transition-all duration-300 w-full  mx-auto  `}>
        <div className="input-content w-full max-w-[740px] relative">
              <input
              type="text"
              placeholder="Search"
              value={query}
              className="border-2 px-3 py-2 border-black w-full h-[45px]focus:outline-none focus:ring-1 focus:ring-black "
              onChange={onSearch}
                    />


                      <div className='absolute top-full bg-white w-full inset-0 '>
                            {query.length>0 &&(

                            <div className="bg-white max-w-[740px] mx-auto mt-2 shadow-lg rounded flex  flex-col gap-3 overflow-scroll z-40 max-h-[500px] scrollbar-hide p-5 ">
                            <div className='flex justify-between'>
                              <span >Search from "{query}"</span>
                              <a href='' className='cursor-pointer'>Enter</a>
                            </div>
                            {filteredProduct.map((item)=>(
                              <Link 
                              onClick={()=>setSearchOpen(false)}
                              key={item.id} to={`/productDetail/${item.id}`} className=' cursor-pointer'>
                                <div className="item flex my-2 items-center gap-4">
                                  <img className='max-w-[100px]' src={item.image1} alt="" />
                                  <div className="name text-sm">{item.name}</div>
                                </div>
                                <hr />
                              </Link>
                            ))}
                          </div>

                          )}
                          </div>

        </div>

      <div
       onClick={handleClose}
       className="close-content text-3xl  cursor-pointer">
        <i className="fa-solid fa-xmark"></i>
      </div>
    
    
    </div>

     

      <div 
      onClick={handleClose}
      className="bg-slate-400/40 h-full ">
      </div>
     
    </div>
  )
}

export default SearchBar

