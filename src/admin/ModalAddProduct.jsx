import React, { useContext, useEffect, useState } from 'react'
import { MyContext } from '../context/UseContext'
import axios from 'axios';
import "./css/modal.css"

const API_URL = "http://localhost:8080/api/products"


const ModalAddProduct = ({selectedProduct, fetchProduct}) => {
    const { modalOpen, setModalOpen } = useContext(MyContext)
    const [form, setForm] = useState({
        name: "", price: "", description: "", category: "", image1:"",image2:"",image3:"",image4:"",image5:"",image6:""
    });
    const [message, setMessage] = useState("")
    const resetForm = ()=>{
        setForm({

                name: "", price: "", description: "", category: "",
                image1:"", image2:"", image3:"", image4:"", image5:"", image6:""

                })
                setMessage("");
                fetchProduct();
    }

    
    useEffect(()=>{
        if(selectedProduct){
            setForm(selectedProduct)
        }else{
            setForm({
                name: "", price: "", description: "", category: "",
                image1:"", image2:"", image3:"", image4:"", image5:"", image6:""
            })
        }
    },[selectedProduct])



    const handleChange = (e) => {
        const {name , value} = e.target;
        setForm({...form,[name]:value})
    }




    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if(selectedProduct){
                await axios.put(`${API_URL}/${selectedProduct.id}`,form)
                setMessage("Product Updated")
                
            }else{
                await axios.post(API_URL,form)
                setMessage("Product Added!")
            }
            fetchProduct();
            resetForm();
            setModalOpen(false);
        } catch (err) {
            console.log("Failed to add product", err);
            setMessage("Error Adding Product")
        }
    }

    return (
        <div className='modal-content z-50'>
            {modalOpen && (
                <div className="modal-body h-screen w-screen fixed bg-slate-500/50 inset-0 flex justify-center items-center">
                    <div className="modal bg-white w-full max-w-[500px] p-5 rounded-lg">
                        <div className="modal-header flex justify-between">
                            <h1>Add Product</h1>
                            <div onClick={() => {setModalOpen(false);resetForm();}} className="close cursor-pointer">X</div>
                        </div>
                        <hr />
                        <div className="modal-body text-lg font-sans font-bold mt-5">
                            <form onSubmit={handleSubmit}>
                                <div className="input-content flex flex-col my-2">
                                    <label htmlFor="name">Product name</label>
                                    <input onChange={handleChange} name='name' value={form.name} className='border-2 border-gray-500 rounded-md py-1 px-2' type="text" placeholder='Name' />
                                </div>
                                <div className="input-content flex flex-col my-2">
                                    <label htmlFor="price">Product Price</label>
                                    <input onChange={handleChange} name='price' value={form.price} className='border-2 border-gray-500 rounded-md py-1 px-2' type="number" placeholder='Price' />
                                </div>
                                <div className="input-content flex flex-col my-2">
                                    <label htmlFor="description">Product Description</label>
                                    <input onChange={handleChange} name='description' value={form.description} className='border-2 border-gray-500 rounded-md py-1 px-2' type="text" placeholder='Description' />
                                </div>
                                <div className="input-content flex flex-col my-2">
                                    <select onChange={handleChange} name="category" value={form.category} className='border-2 border-gray-500 rounded-md py-1 px-2'>
                                        <option value="">Select category</option>
                                        <option value="cap">Cap</option>
                                        <option value="shirt">Shirt</option>
                                        <option value="pant">Pant</option>
                                        <option value="socks">Socks</option>
                                        <option value="stiker">Stiker</option>
                                    </select>
                                </div>

                                <div className="image grid grid-cols-2 gap-3 mt-3">
                                    {Array.from({length:6}).map((_,i)=>(
                                        <input  
                                        key={i}
                                        type="text" 
                                        name={`image${i+1}`}
                                        value={form[`image${i+1}`]}
                                        onChange={handleChange}
                                        placeholder={`Product Url ${i+1}...`}
                                        className='py-1 border-2'
                                        />
                                    ))}
                                    
                                </div>

                                <hr />
                                <div className="btn-submit mt-5 flex text-white gap-3 justify-end">
                                    <button
                                        type='button'
                                        
                                        onClick={() => {setModalOpen(false);resetForm();}}
                                        className='bg-slate-400 py-1 px-3 rounded-md'>Cancel</button>
                                    <button 
                                    className={`py-1 px-3 rounded-md bg-blue-500`} type="submit"
       
                                    >{selectedProduct ? "Update":"Add"} Product  </button>
                                </div>
                                {message && <p className='text-blue-500 text-center'>{message}</p>}
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default ModalAddProduct
