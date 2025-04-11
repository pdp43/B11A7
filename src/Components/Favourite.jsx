import React from 'react'
import { FaRegHeart } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { ToastContainer, toast } from 'react-toastify';

function Favourite({ favourite,setFavourite,count,setCount,favoritedIds, setFavoritedIds,bidItems, setBidItems }) {

  // remove item from the list
  const handleRemoveItem = (item) =>{
    const filteredItem = favourite.filter((x)=>x.id!==item.id);
    setFavourite(filteredItem);
    setCount(()=>count-item.currentBidPrice);
    toast("🦄 Item is Removed from Favourite Lists!")
    const filteredBid = favoritedIds.filter((x)=>x!==item.id);
    setFavoritedIds(filteredBid)

  }

  return (
    <div className='w-[40%]'>
      {/* <ToastContainer /> */}
      <div className=" bg-white rounded-2xl py-5 flex  items-center flex-col justify-center">
       
                <div className='flex gap-3 items-center justify-center text-3xl font-medium text-[#0E2954]   py-6 w-full border-b border-gray-400'>
                  <FaRegHeart /><h3>Favorite Items</h3>
                </div>

          {favourite.length === 0 ? (
                <div className='block w-full border-b border-gray-400 py-6 text-center'>
                  <p className='text-2xl font-medium'>No favorites yet</p><br />
                  <p className='w-[287px] text-lg opacity-[70%] text-center mx-auto'>
                    Click the heart icon on any item to add it to your favorites
                  </p>
                </div>) 
                : 
                (
            favourite.map((fav) => (
              <div key={fav.id} className='w-full border-b border-gray-400 py-6 px-[24px] flex gap-[24px] items-start'>
                
                 <img src={fav.image} alt="" className='w-[95px]' />
                  <div className='text-base text-[#0E2954] w-[296px]'>
                    <p >{fav.title}</p>
                    <div className='flex gap-10 mt-2'>
                      <p>${fav.currentBidPrice}</p>
                      <p>Bids: {fav.bidsCount}</p>
                    </div>
                    </div>
                  <IoMdClose onClick={()=>handleRemoveItem(fav)}/>
              </div>
            ))
          )}

          <div className='w-full flex justify-around py-6'>
           
              <p className='text-2xl font-normal text-[#000000]'>Total bids Amount</p>
              <p className='text-2xl font-medium text-[#000000]'>${count}</p>
            
          </div>
       
      </div>
    </div>
  )
}

export default Favourite;
