import React, { useState } from 'react';
import { HiDotsVertical } from "react-icons/hi";
import { useDispatch, useSelector } from 'react-redux';
import { addToHistory, addToLiked, addToPlaylist, addToWatchLatter } from '../utils/addToDashSlice';

const VideoCard = ({ info }) => {
  const dispatch = useDispatch();
  const { snippet } = info;
  // console.log("info = " + info)
  // console.log("videos coard " + snippet)
  const { channelTitle, title, thumbnails, } = snippet;
  const [showOptions, setShowOptions] = useState(false);
  const isToggelMenuOpen = useSelector(store => store.app.isMenueOpen);
  // const isToggelMenuOpen = true;
  // console.log(isToggelMenuOpen)

  const handle3DotButton = () => {
    // Add functionality to handle 3-dot button click
    console.log('3-dot button clicked');
    setShowOptions(!showOptions);

  };
  const handleAddToPlaylist = () => {
    // Add functionality to handle 3-dot button click
    setShowOptions(!showOptions);
    console.log(info.id)
    dispatch(addToPlaylist(info));

  };
  const handleAddToWatchLater = () => {
    // Add functionality to handle 3-dot button click
    setShowOptions(!showOptions);
    dispatch(addToWatchLatter(info));
  };
  const handleAddToLike = () => {
    // Add functionality to handle 3-dot button click
    console.log("addtoliked buton clidedd ")
    setShowOptions(!showOptions);
    dispatch(addToLiked(info));
  };

  return (
    <div className={"relative w-[360px] mx-[4px] my-[2vh] border border-gray-300 rounded-xl " +(isToggelMenuOpen ? "md:max-w-[349px] md:min-w-[349px]" : "md:max-w-[320px] md:min-w-[320px]")}>      
      <img className="w-full object-cover border rounded-t-lg" src={thumbnails.medium.url} alt="Video thumbnail" />
      <div className="m-2">
        <div className='flex justify-between pt-1 min-w-0  max-h-[48px]'  >
          <p className="text-sm font-bold overflow-hidden line-clamp-2">{title}</p>
          {/* Stop propagation so the Link doesn't navigate */}
          <span onClick={(e) => {
            console.log("3 dot clicked")
            e.stopPropagation();
            e.preventDefault();
            handle3DotButton();

          }} className=''>
            <HiDotsVertical />
          </span>
        </div>
        <p className="text-gray-500 truncate">{channelTitle}</p>
        <p className="text-gray-500 truncate">{Math.floor(info?.statistics?.viewCount / 1000)}K</p>
      </div>
      {
        showOptions && (
          <div className="absolute  right-5 bottom-12 p-[3px] bg-white border-2 border-gray-300 rounded-md">
            <p className='px-1 hover:bg-gray-200' onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleAddToWatchLater() }}>Add to Wath Later</p>
            <p className='px-1 hover:bg-gray-200' onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleAddToPlaylist() }}>Add to Palylist</p>
            <p className='px-1 hover:bg-gray-200' onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleAddToLike() }} >Like</p>
          </div>
        )
      }
    </div>
  );
};

export default VideoCard;
