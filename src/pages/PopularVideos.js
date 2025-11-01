import React, { useEffect } from 'react'
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GOOGLE_API_KEY } from '../utils/constants';
import VideoCard from '../componests/VideoCard';

const PopularVideos = () => {
    const [popularVideos , setPopularVideos] =useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const response = await fetch('https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&regionCode=US&key='+ GOOGLE_API_KEY);
            const result = await response.json();
            const data = result.items;
            console.log(data);
            setPopularVideos(data);
        }
    
        fetchData();
        console.log(popularVideos);
        
    }, []);
  return (
    <div className=' h-screen overflowy-auto flex flex-wrap'>
            {   popularVideos.length === 0 ? <h1> No result found</h1> :
                popularVideos.map((video) => (
                    <Link to={"/watch?v=" + video.id.videoId} key={video.id}> <VideoCard info={video} /></Link>
                ))
            }

        </div>
  )
}

export default PopularVideos

