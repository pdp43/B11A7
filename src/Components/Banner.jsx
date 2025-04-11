import React from 'react'

function Banner() {
  return (
    <div className="w-full h-[700px] relative bg-[url('/assets/Banner-min.jpg')] bg-cover bg-center  px-[140px] ">
        <div className='absolute top-60 sora-font'>
            <h3 className='text-white font-semibold text-4xl w-[600px]'>Bid on Unique Items from Around the World</h3>
            <p className='text-white text-2xl font-light w-[642px] my-5'>Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions</p>
            <button className='bg-white rounded-4xl py-4 px-12 text-xl font-medium'>Explore Auctions</button>
        </div>
    </div>
  )
}

export default Banner