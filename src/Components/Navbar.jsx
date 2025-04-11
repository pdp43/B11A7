import React from 'react'
import { PiBell } from "react-icons/pi";

function Navbar() {
  return (
    <div className='flex justify-between px-[140px] py-[25px] items-center'>
      {/* logo */}
      <div>
      <h3 className='text-3xl text-[#003EA4] '>Auction<span className='text-[#FFD337] font-bold'>Gallery</span></h3>
      </div>
      {/* menu */}
      <div>
        <ul className='flex gap-[78px] text-xl items-center'>
          <li><a href='#'>Home</a></li>
          <li><a href='#'>Auctions</a></li>
          <li><a href='#'>Categories</a></li>
          <li><a href='#'>How to works</a></li>
        </ul>
      </div>
     {/*  */}
     <div className='flex gap-4 items-center'>
       {/* indicator */}
       <div tabIndex={0} role="button" className="btn btn-ghost btn-circle bg-slate-200">
       <div className="indicator ">
      <PiBell className='text-2xl'/>
      <span className="badge badge-xs rounded-full py-2  text-center bg-slate-700 text-white indicator-item">9</span>
      </div>
      </div>
      {/* profile */}
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
        </div>
      </div>
     </div>
    </div>
  )
}

export default Navbar

