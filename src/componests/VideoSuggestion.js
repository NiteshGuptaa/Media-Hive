import React, { useEffect, useState } from 'react'
import { GOOGLE_API_KEY, YOUTUBE_POPULAR_VIDEOS_API } from '../utils/constants';
import { useDispatch } from 'react-redux';
import { addToHistory, addToLiked, addToPlaylist, addToWatchLatter } from '../utils/addToDashSlice';
import { HiDotsVertical } from 'react-icons/hi';
import { Link } from 'react-router-dom';

const VideoSuggestion = ({ videoInfo }) => {
    const [relatedVideos, setRelatedVideos] = useState([]);
    const dispatch = useDispatch();
    const [showOptions, setShowOptions] = useState(false);
    const [clickedId, setClickedId] = useState(null);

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
        console.log("add to  wahtch latter click ked")
        setShowOptions(!showOptions);
        dispatch(addToWatchLatter(item));
    };
    const handleAddToLike = (item) => {
        // Add functionality to handle 3-dot button click
        setShowOptions(!showOptions);
        dispatch(addToLiked(item));
    };

    // Only call getRelatedVideos when videoInfo is available.
    useEffect(() => {
        console.log("videoInfo: ", videoInfo + " useEffect called");
        if (videoInfo && videoInfo.snippet?.title) {
            getRelatedVideos();
        } else {
            console.log("videoInfo not available, useEffect se returnd ");
        }
    }, [videoInfo]);

    const getRelatedVideos = async () => {
        try {

            const currentTitleSegment = videoInfo.snippet.title.split('|')[0].trim().toLowerCase();
            const response = await fetch('https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=25&q=' + currentTitleSegment + '&type=video&key=' + GOOGLE_API_KEY);
            const data = await response.json();
            console.log(data.items);
            // Set the related videos list. (Or you could set relatedVideosList if you want to show the filtered list.)
            setRelatedVideos(data.items);
        } catch (error) {
            console.error("Error fetching related videos:", error);
        }
    };

    if (!videoInfo || !relatedVideos) return <div className=''>No Related Videos Found</div>;

    return (
        // <div className='  md:grid-cols-4'>

        <div className=" flex flex-col md:grid-cols-4 ml-3">
            <p className='pt-1 pb-1 font-bold'>Related Videos</p>
            {relatedVideos.map((item, index) => (
                <Link to={"/watch?v=" + item.id.videoId} key={item.id || index}>
                    <div className="relative flex border p-2 px-1 rounded hover:bg-gray-300 h-[140px]">
                        {/* Thumbnail container with fixed dimensions */}
                        <div className="w-[220px] h-[120px] flex-shrink-0">
                            <img
                                src={item.snippet.thumbnails.medium.url}
                                alt={item.snippet.title}
                                className="w-full h-full object-cover rounded"
                            />
                        </div>
                        {/* Title and channel name container */}
                        {/* <div className="pl-2 flex justify-between flex-1 min-w-0">
                            <div className="min-w-0">
                                <h3 className="text-sm font-bold h-[45px] overflow-hidden truncate">
                                    {item.snippet.title}
                                </h3>
                                <p className="text-xs text-gray-500 truncate">{item.snippet.channelTitle}</p>
                                <p className="text-xs text-gray-500 truncate">
                                    {Math.floor(item?.statistics?.viewCount / 1000)}K
                                </p>
                            </div>
                            <div className="flex-shrink-0">
                                <span
                                    onClick={(e) => {
                                        setClickedId(item.id);
                                        e.stopPropagation();
                                        e.preventDefault();
                                        handle3DotButton();
                                    }}
                                    className="cursor-pointer"
                                >
                                    <HiDotsVertical />
                                </span>
                            </div>
                        </div> */}

                        <div className="pl-2 flex justify-between flex-1 min-w-0">
                            <div className="min-w-0">
                                <h3 className="text-sm font-bold overflow-hidden line-clamp-2">
                                    {item.snippet.title}
                                </h3>
                                <p className=" pt-2 text-xs text-gray-500 truncate">{item.snippet.channelTitle}</p>
                                <p className="text-xs text-gray-500 truncate">
                                    {Math.floor(item?.statistics?.viewCount / 1000)}K
                                </p>
                            </div>
                            <div className="flex-shrink-0">
                                <span
                                    onClick={(e) => {
                                        setClickedId(item.id);
                                        e.stopPropagation();
                                        e.preventDefault();
                                        handle3DotButton();
                                    }}
                                    className="cursor-pointer"
                                >
                                    <HiDotsVertical />
                                </span>
                            </div>
                        </div>



                        <div>
                            {
                                showOptions && clickedId === item.id && (
                                    <div className="absolute  right-5 bottom-12 p-[3px] bg-white border-2 border-gray-300 rounded-md">
                                        <p className='px-1 hover:bg-gray-200' onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleAddToWatchLater(item) }}>Add Wath Later</p>
                                        <p className='px-1 hover:bg-gray-200' onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleAddToPlaylist(item) }}>Add to Palylist</p>
                                        <p className='px-1 hover:bg-gray-200' onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleAddToLike(item) }} >Like</p>
                                    </div>
                                )
                            }
                        </div>

                    </div>
                </Link>
            ))}
        </div>
        // </div>
    );
};

export default VideoSuggestion;
