import React, { useContext, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MyContext } from '../context/UseContext';


const ProductDetail = () => {
  const { id } = useParams();
  const [product , setProduct] = useState(true)
  const [mainImage , setMainImage] = useState("")
  const {addToCart, addProduct , setCartOpen} = useContext(MyContext)

useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(`http://localhost:8080/api/products/${id}`)
        const data = await res.json()
        setProduct(data.data)
        console.log(data.data);
        setMainImage(data.data.image1)
        
      } catch (err) {
        console.log("Error fetching product", err)
      }
    }
    fetchData()
  }, [id])
   console.log(addToCart);
   

  if (!product) return <div>Loading...</div>;

   const images = [
      product.image1,
      product.image2,
      product.image3,
      product.image4,
      product.image5,
      product.image6
    ].filter(Boolean);


  

  return (
     <div className="py-10 card">
      <div className="max-w-[1100px] mx-auto flex flex-col px-4">
        <Link to="/" className="text-graySHOOT hover:underline">Back</Link>
       
            <div className="detail mt-10 md:flex gap-6">
          {/* Left side - Product images */}
          <div className="w-full md:w-1/2 product-img bg-slate-200/25">
            <div className="main-img mb-4">
              <img
                src={mainImage}
                alt="Product"
                className="w-full h-auto object-cover "
              />
            </div>

           {images.length>1 &&(
              <div className="img-option flex gap-2 overflow-x-auto scrollbar-hide">
                  {
                   images.map((image,index)=>(
                    <img 
                    key={index}
                    src={image}
                    alt={`Option ${index+1}`}
                    className="w-[100px] h-[100px] object-cover p-2 border rounded-md cursor-pointer hover:border-black transition  "
                    onClick={()=>setMainImage(image)}
                    />
                   ))
                  }
              </div>
           )}
          </div>

          {/* Right side - Product details */}
          <div className="w-full md:w-1/2 flex flex-col gap-5 p-4">
            <div className="instoke text-green-600 font-medium">In stock</div>

            <h1 className="text-3xl font-normal text-start">
             {product.name}
            </h1>

            <div className="price flex justify-between items-center my-5">
              <span className="text-lg font-semibold">{product.price}</span>
              <div className="size">
                <select className="border border-gray-300 rounded-md px-2 py-1">
                  <option value="xl">XL</option>
                  <option value="xxl">XXL</option>
                  <option value="2xl">2XL</option>
                  <option value="m">M</option>
                  <option value="l">L</option>
                </select>
              </div>
            </div>

            <button 
            onClick={()=>{addProduct(product);setCartOpen(true)}}
            className="bg-black text-white h-[45px] rounded-md w-full hover:bg-gray-800 transition">
              ADD TO CART
            </button>

            <div className="flex justify-between text-sm mt-4">
              <a href="#" className="hover:underline">TECHNICAL DETAILS</a>
              <a href="#" className="hover:underline">SIZE CHART</a>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  )
}

export default ProductDetail
