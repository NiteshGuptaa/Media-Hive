import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { FaPlay } from "react-icons/fa";
import { HiDotsVertical } from 'react-icons/hi';
import { addToHistory, addToPlaylist, addToWatchLatter, removeFromHistory, removeFromLiked, removeFromWatchLatter } from '../utils/addToDashSlice';


const History = () => {
  const dispatch = useDispatch();
  const [showOptions, setShowOptions] = useState(false);
  const [clickedId, setClickedId] = useState(null);

  // Get the watch later array from the Redux store
  // useEffect(() => {
  const historyData = useSelector((store) => store.addToDashSlice.history);
  console.log("historyData = ", historyData)
  // }, []);

  // Fallback if no data available.
  if (!historyData || historyData.length === 0) {
    return <div className='h-screen w-screen p-5 text-red-400 text-2xl'>Oops! Your watch histry is empty.</div>;
  }

  // Clone and reverse the array so that the last added item comes first.
  const reversedData = [...historyData].reverse();
  // Get the last element (now the first in the reversed array) for the first column.
  const lastItem = reversedData[0];


  const handle3DotButton = () => {
    // Add functionality to handle 3-dot button click
    // console.log('3-dot button clicked');
    setShowOptions(!showOptions);

  };
  const handleAddToPlaylist = (item) => {
    // Add functionality to handle 3-dot button click
    setShowOptions(!showOptions);
    // console.log(info.id)
    dispatch(addToPlaylist(item));  

  };
  const handleAddToWatchLater = (item) => {
    // Add functionality to handle 3-dot button click
    console.log("handleadd to  wahtch latter click ked")
    setShowOptions(!showOptions);
    dispatch(addToWatchLatter(item));
  };
  const handleRemoveFromHistory = (item) => {
    // Add functionality to handle 3-dot button click
    setShowOptions(!showOptions);
    dispatch(removeFromHistory(item));
  };

  return (
    <div className="p-2">
      {/* Responsive grid:
          - Mobile (default): single column (stacked)
          - md and above: 5-column grid with first column spanning 2 (≈40%) and second column spanning 3 (≈60%)
      */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* First Column: 40% width on md and above */}
        <div className="md:col-span-2 bg-gray-200 rounded-md p-4">
          <img
            src={lastItem.snippet.thumbnails.medium.url}
            alt={lastItem.snippet.title}
            className="w-full rounded"
          />
          <h2 className="text-xl font-bold mb-2">{lastItem.snippet.title}</h2>
          <Link to={"/watch?v=" + lastItem.id}>
            <button className="flex items-center justify-center hover:bg-gray-200 px-5 py-1 mt-3 border border-black rounded-full">
              <span className="py-1"><FaPlay /></span>
              <span className="pl-2">Play All</span>
            </button>
          </Link>
        </div>

        {/* Second Column: 60% width on md and above */}
        {/* Set a fixed height so that only this column scrolls */}
        <div className="md:col-span-3 h-[calc(100vh-150px)] overflow-y-auto">
          {/* Flex container to display items vertically (or horizontally if you prefer) */}
          <div className=" flex flex-col gap-2">
            {reversedData.map((item, index) => (
              <Link to={"/watch?v=" + item.id} key={item.id || index}>
                <div className="relative flex border p-2 px-4 rounded hover:bg-gray-300 h-[140px]">
                  {/* Thumbnail container with fixed dimensions */}
                  <div className="w-[220px] h-[120px] flex-shrink-0">
                    <img
                      src={item.snippet.thumbnails.medium.url}
                      alt={item.snippet.title}
                      className="w-full h-full object-cover rounded"
                    />
                  </div>
                  {/* Title and channel name container */}
                  <div className="pl-2 flex justify-between  ">
                    <div>
                      <h3 className="text-sm font-bold h-[40px] overflow-hidden">{item.snippet.title}</h3>
                      <p className="text-xs text-gray-500">{item.snippet.channelTitle}</p>
                      <p className="text-xs text-gray-500">{Math.floor(item?.statistics?.viewCount / 1000)}K</p>

                    </div>
                    <div>
                      {/* Stop propagation so the Link doesn't navigate */}
                      <span onClick={(e) => {
                        console.log("3 dot clicked")
                        setClickedId(item.id)
                        e.stopPropagation();
                        e.preventDefault();
                        handle3DotButton();

                      }} className='3dot  '>
                        <HiDotsVertical />
                      </span>
                      {
                        showOptions &&  clickedId === item.id && (
                          <div className="absolute  right-5 bottom-12 p-[3px] bg-white border-2 border-gray-300 rounded-md">
                            <p className='px-1 hover:bg-gray-200' onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleAddToWatchLater(item) }}>Add to  Later</p>
                            <p className='px-1 hover:bg-gray-200' onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleAddToPlaylist(item) }}>Add to Palylist</p>
                            <p className='px-1 hover:bg-gray-200' onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleRemoveFromHistory(item) }} >Remove from History</p>
                          </div>
                        )
                      }
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default History;
