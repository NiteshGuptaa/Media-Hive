import React from 'react'
import { useSelector } from 'react-redux';

const VideoCardShimmerUi = () => {
    const arr = new Array(16).fill(0);
    // console.log(arr);
    const isToggelMenuOpen = useSelector(store => store.app.isMenueOpen);


    return (
        <div className='flex flex-wrap '>
            
            {
                arr.map(() =>
                     <div className={"w-[360px] h-[350px] mx-[4px] my-[2vh] border border-gray-300 rounded-xl " +(isToggelMenuOpen ? "md:max-w-[349px] md:min-w-[349px] h-[350px]" : "md:max-w-[320px] md:min-w-[320px] h-[350px]")}>      
   
                        <div className='h-[70%]  bg-gray-300 border border-gray-300 rounded-lg'>
                        </div>
                        <div className='h-[10%] w-[80%] mt-2  bg-gray-300  border border-gray-300 rounded-md '>
                        </div>
                        <div className='h-[5%] w-[30%] mt-1  bg-gray-300 border border-gray-300 rounded-md'>
                        </div>
                        <div className='h-[5%] w-[20%] mt-1  bg-gray-300 border border-gray-300 rounded-md'>
                        </div>
                        
                     </div>)
            }
        </div>
    )
}

export default VideoCardShimmerUi
