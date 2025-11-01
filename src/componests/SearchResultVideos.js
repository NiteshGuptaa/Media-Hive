import React, { useEffect } from 'react'
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { GOOGLE_API_KEY } from '../utils/constants';
import VideoCard from './VideoCard';
import VideoCardShimmerUi from './VideoCardShimmerUi';

const SearchResultVideos = () => {
    const {query} = useParams();
    const [searchResult , setSearchResult] =useState([]);
    let cache = {};

    useEffect(() => {
        const fetchData = async () => {
            console.log(query);
            if(cache[query]){
                setSearchResult(cache[query]);
                console.log(query + " -- alread cache me tha -- " + cache[query]);
                
            }else{

                const response = await fetch('https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=25&q=' + query + '&type=video&key='+ GOOGLE_API_KEY);
                const result = await response.json();
                const data = result.items;
                console.log(data);
                setSearchResult(data);
            }
        }
    
        fetchData();
        console.log(searchResult);
        
    }, [query]);
  return (
    <div className=' h-screen overflowy-auto flex flex-wrap'>
            {   searchResult.length === 0 ? <h1 className='h-screen w-screen p-5  text-red-400 text-2xl'>  <VideoCardShimmerUi /></h1> :
                searchResult.map((video) => (
                    <Link to={"/watch?v=" + video.id.videoId} key={video.id}> <VideoCard info={video} /></Link>
                ))
            }

            

        </div>
  )
}

export default SearchResultVideos
