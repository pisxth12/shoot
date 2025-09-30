import React, { useContext } from 'react'
import { MyContext } from '../context/UseContext'
const Chekout = ({setModalCheckOut}) => {
    const {totalPrice}  = useContext(MyContext)

  return (
    <div className='modal-check-out'>
        <div className="modal-content fixed h-screen w-screen bg-slate-600/50 inset-0 flex justify-center items-center">
            <div className="modal p-3 bg-white h-[500px] w-[400px]">
                <div className="modal-header mb-2 justify-between flex">
                    <h1>Scan Here</h1>
                    <span
                    className='cursor-pointer  px-1'
                    onClick={()=>setModalCheckOut(false)}
                    >
                        <i class="fa-solid fa-xmark"></i>
                    </span>  
                </div>
                <hr />
                <div className="qr">
                    <img className='bg-red-400 w-[500px]' src="https://www.free-barcode-generator.net/images/start/qrcode_email_en.png" alt="" />
                </div>

                <div className="total">
                    <span>Total :$ {totalPrice.toFixed(2)} USD</span>
                </div>
            </div>

        </div>
    </div>
  )
}

export default Chekout
