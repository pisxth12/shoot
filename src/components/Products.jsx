
import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import "./css/cardAnimetion.css"

const Products = () => {
  const [products ,setProducts] = useState([])
  const navigation = useNavigate();

  async function fetchProduct() {
    try{
      const res = await axios.get("http://localhost:8080/api/products");
      setProducts(res.data.data);
      
    }catch(error){
      console.log("Errror fetching data" , error);
      
    }
    
  }

  useEffect(()=>{
    fetchProduct()
  },[])

  return (
    <div 
    style={{padding:"0 15px"}} className='grid grid-cols-1 lg:grid-cols-4 gap-2 mt-10'>
        
        {products.map(product=>(
          <div style={{fontSize:"13px"}} key={product.id} 
          onClick={()=>navigation(`/productDetail/${product.id}`)}
          className="card group   cursor-pointer lg:max-h-[550px] lg:max-w-[360px] p-5  text-center">
            <div className="img relative cursor-pointer">
              <img src={product.image1} alt="" />
              {product.image2 && (
                <img src={product.image2} alt={product.name} 
                className={`absolute bg-red-200 inset-0 opacity-0 cursor-pointer lg:group-hover:opacity-100 transition-opacity duration-300`}
                />
              )}
            </div>
            <div className="title">
              <a href='' className='text-center'>{product.name}</a>
            </div>
            <div className="price  ">
              <h5 className='mt-5 text-center'>${product.price.length===2 ? product.price : product.price.toFixed(2)}</h5>
            </div>
          </div>
        ))}
      
    </div>
  )
}

export default Products
