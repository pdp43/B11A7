import React, { useEffect, useState } from 'react'
import { FaRegHeart, FaHeart } from "react-icons/fa"; 
import Favourite from './Favourite';
import { ToastContainer, toast } from 'react-toastify';

function Active() {
  const [bidItems, setBidItems] = useState([]);
  const [favourite, setFavourite] = useState([]);
  const [favoritedIds, setFavoritedIds] = useState([]);
  const [count,setCount] = useState(0);

  // fetch bids data
  useEffect(() => {
    fetch("bid.json")
      .then(res => res.json())
      .then(data => setBidItems(data));
  }, []);

  // add items to favourite list
  const handleClick = (item) => {
    if (!favoritedIds.includes(item.id)) {
      setFavourite(prev => [...prev, item]);
      setFavoritedIds(prev => [...prev, item.id]);
      setCount(()=>count+item.currentBidPrice)
      toast("🦄 Item is added to your Favourite Lists!")
    }
  };

  return (
    <div className='bg-slate-100 px-[140px] py-[132px] sora-font'>
       <ToastContainer />
      <h3 className='text-3xl font-medium text-[#0E2954]'>Active Auctions</h3>
      <p className='text-xl font-normal mt-5 opacity-[80%]'>Discover and bid on extraordinary items</p>

      <div className='flex gap-[24px] mt-16'>
        <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100 w-[60%] rounded-2xl p-4">
          <table className="table">
            <thead>
              <tr className='text-black text-xl font-normal'>
                <td colSpan={2}>Items</td>
                <td>Current Bid</td>
                <td>Time Left</td>
                <td>Bid Now</td>
              </tr>
            </thead>
            <tbody>
              {bidItems.map((bid) => (
                <tr key={bid.id}>
                  <td className='w-[96px]'><img src={bid.image} alt="" className='w-[full]' /></td>
                  <td><h4 className='text-lg text-[#0E2954]'>{bid.title}</h4></td>
                  <td><p className='text-lg text-[#0E2954]'>${bid.currentBidPrice}</p></td>
                  <td><p className='text-base text-[#0E2954]'>{bid.timeLeft} Days left</p></td>
                  <td>
                    {favoritedIds.includes(bid.id) ? (
                      <FaHeart className='text-xl text-red-500 cursor-not-allowed' />
                    ) : (
                      <FaRegHeart
                        className='text-xl cursor-pointer'
                        onClick={() => handleClick(bid)}
                      />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Favourite 
        favourite={favourite} setFavourite={setFavourite}
        count={count} setCount={setCount}
        favoritedIds={favoritedIds} setFavoritedIds={setFavoritedIds}
        bidItems={bidItems} setBidItems={setBidItems}
         />
      </div>
    </div>
  );
}

export default Active;
