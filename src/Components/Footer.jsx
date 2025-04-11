import React from 'react'

function Footer() {
  return (
    <div className='py-[132px]  flex flex-col justify-center items-center w-full'>
         {/* logo */}
      <div>
       <h3 className='text-3xl text-[#003EA4] '>Auction<span className='text-[#FFD337] font-bold'>Gallery</span></h3>
      </div>
      
       
        <div className='flex gap-[18px] text-xl items-center my-4 sora-font'>
          <h4>Bid.</h4>
          <h4>Win.</h4>
          <h4>Own.</h4>
        </div>
      
      
       {/* menu */}
       <div>
        <ul className='flex gap-[50px] text-lg items-center poppins-regular '>
          <li><a href='#'>Home</a></li>
          <li><a href='#'>Auctions</a></li>
          <li><a href='#'>Categories</a></li>
          <li><a href='#'>How to works</a></li>
        </ul>
      </div>

      <h5 className='text-lg mt-7 sora-font'>© 2025 AuctionHub. All rights reserved.</h5>
    </div>
  )
}

export default Footer