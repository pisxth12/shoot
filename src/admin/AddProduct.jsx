import React, { useContext, useEffect, useState } from 'react'
import ModalAddProduct from './ModalAddProduct'
import { MyContext } from '../context/UseContext'
import axios from 'axios'

const API_URL = `http://localhost:8080/api/products`
const AddProduct = () => {
  const {setModalOpen} = useContext(MyContext)
  const [products , setProducts] = useState([])
  const [selectedProduct , setSelectedProduct] = useState(null)

  async function fetchProduct() {
    try{
      const res = await fetch(API_URL)
      const data = await res.json();
      setProducts(data.data)
      console.log(data.data);
      
    }catch(err){
      console.log("fetch product error" , err);
    }
  }

  useEffect(()=>{
    fetchProduct();
  },[])





  const handleDelete = async(id)=>{
    try{
      await axios.delete(`${API_URL}/${id}`)
      setProducts(products.filter(product=>product.id !==id))
    }catch(err){
      console.log("Delete failed!",err);
    }
  }
  const handleUpdate=async(product)=>{
    console.log(product);
    setSelectedProduct(product)
   setModalOpen(true)
  }

  return (
    <div className='container px-4  w-full mx-auto  mt-5'>
      <div className="title text-center py-3 md:text-3xl ">
        <h1 className='animate-pulse border-b-2 w-fit mx-auto border-black'>Welcome Admin</h1>
      </div>
      <div className="add-content flex justify-end bg-gray-300 p-3 rounded-md">
        <button 
        onClick={()=>setModalOpen(true)}
        className='bg-blue-500 p-2 rounded-md text-white hover:scale-90 hover:shadow-2xl shadow-gray-600'>Add Product</button>
      </div>

      <ModalAddProduct selectedProduct={selectedProduct} fetchProduct={fetchProduct}/>


    <div className="bg-gray-100  p-6">

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
       {products.map((product)=>(
         <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <div className="w-full h-64 bg-gray-200">
                  <img 
                    className="w-full h-full object-contain p-4"
                    src={product.image1}
                    alt={product.name}
                  />
                </div>
                <div className="p-5">
                  <h2 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-3">
                    {product.description}
                  </h2>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-blue-600 font-bold text-xl">${product.price.toFixed(2)}</span>
                    <span className="bg-blue-100 text-blue-800 text-sm font-medium px-2 py-1 rounded-full">
                      {product.category}
                    </span>
                  </div>
                  <div className="btn-content text-white flex gap-3 justify-end mt-5">
                    <button 
                    onClick={()=>handleDelete(product.id)}
                    className='px-3 active:scale-95 bg-red-500 py-2 rounded-lg'>Delete</button>
                    <button 
                    onClick={()=>handleUpdate(product)}
                    className='px-3 active:scale-95 text-black bg-yellow-300 py-2 rounded-lg'>Update</button>
                  </div>
                </div>
              </div>
       ))}

        </div>
</div>
    </div>
  )
}

export default AddProduct
