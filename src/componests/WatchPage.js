import React, { useEffect, useState } from 'react'
import Video from './Video';
import VideoSuggestion from './VideoSuggestion';
import LiveChat from './LiveChat';
import LiveVideoComments from './LiveVideoComments';
import { useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { closeMenue } from '../utils/appSlice';
import { GOOGLE_API_KEY, YOUTUBE_VIDEO_API } from '../utils/constants';
import CommentContainer from './CommentContainer';

const WatchPage = () => {
    console.log("watch page executed")
    const [videoInfo, setVideoInfo] = useState(null);
    const dispatch = useDispatch();
    const [searchParams] = useSearchParams();


    useEffect(() => {
        dispatch(closeMenue());
    }, [dispatch]);


    useEffect(() => {
        getVideoInfo();
        console.log("useEffect : get video info executed")
    }, [searchParams]);

    const getVideoInfo = async () => {
        try {
            const data = await fetch(YOUTUBE_VIDEO_API + searchParams.get("v") + "&key=" + GOOGLE_API_KEY);
            const json = await data.json();
            console.log("data fetched")
            console.log(json.items[0]);
            setVideoInfo(json.items[0]);
        }
        catch (error) {
            console.error(error);
        }
    };

    return (

        <div className="my-4 w-full grid grid-cols-1 md:grid-cols-12 ">
            {/* // <div className='m-4 w-full flex flex-col md:flex-row'> */}

            {/* Video Section (Larger) */}
            <div className="md:col-span-8">
                <Video videoInfo={videoInfo} />
            </div>

            {/* Suggested Videos (Smaller) */}
            <div className="md:col-span-4">
                {/* <div className='w-full md:w-[350px]'> */}

                <VideoSuggestion videoInfo={videoInfo} />
            </div>

            {/* Comments Section (Same Width as Video) */}
            <div className="md:col-span-8">
                {/* <CommentContainer videoId={videoInfo?.id} /> */}
            </div>
        </div>



    )
}

export default WatchPage