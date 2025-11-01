import React, { useState, useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { RoundedButton } from './Button';
import CommentContainer from './CommentContainer';
import { addToHistory } from '../utils/addToDashSlice';

const Video = ({ videoInfo }) => {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  // overlayVisible is true until a user clicks to play the video
  const [overlayVisible, setOverlayVisible] = useState(true);

  // more button manipulation code
  const [expanded, setExpanded] = useState(false);
  const [hasOverflow, setHasOverflow] = useState(false);
  const contentRef = useRef(null);

  useEffect(() => {
    if (contentRef.current) {
      // If the content's full height exceeds 80px, mark it as overflowing.
      setHasOverflow(contentRef.current.scrollHeight > 80);
    }
  }, [videoInfo?.snippet?.description]);


  const handleAddToHistory = () => {
    console.log("You have played this video");
    dispatch(addToHistory(videoInfo));
    console.log("Video added to history");
    setOverlayVisible(false); // remove overlay after click so user can interact with the iframe
  };

  if (videoInfo === null) return null;

  return (
    <div className="col-span-7 overflow-hidden max-w-full relative">
      <div className="object-cover">
        <iframe
          className="w-full max-w-[917px] h-[300px] md:h-[440px] border rounded-md"
          src={"https://www.youtube.com/embed/" + searchParams.get("v") + "?si=1sFud5J_w_E84ayd"}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
        {overlayVisible && (
          <div
            onClick={handleAddToHistory}
            className="absolute top-0 left-0 w-full h-full cursor-pointer"
            style={{ backgroundColor: "transparent" }}
          ></div>
        )}
      </div>

      <div className="font-bold m-1">
        <h3 className="font-bold text-2xl px-2">{videoInfo.snippet.title}</h3>
      </div>

      <div className="flex justify-between m-1 border border-gray-100">
        <div className="flex items-center">
          <h5 className="font-bold text-xl my-2 px-2">{videoInfo.snippet.channelTitle}</h5>
          <RoundedButton value={"Subscribe"} />
        </div>
        <div className="flex justify-end">
          <RoundedButton value={"Like"} />
          <RoundedButton value={"Share"} />
          <RoundedButton value={"Download"} />
        </div>
      </div>

      {/* <div className="h-[80px] overflow-hidden bg-gray-200 p-2 border rounded-lg m-1">
        <h5>{videoInfo.snippet.description}</h5>
        <button className="p-2 bg-red-400">more</button>
      </div> */}

      <div
        className="bg-gray-200 p-2 border rounded-lg m-1 relative"
        style={{
          height: expanded ? "auto" : "80px",
          overflow: "hidden"
        }}
      >
        <h5 ref={contentRef}>{videoInfo.snippet.description}</h5>
        {hasOverflow && !expanded && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="absolute bottom-0 right-0 px-2 border rounded-md bg-gray-400"
          >
            {expanded ? "hide" : "more"}
          </button>
        )}
        {hasOverflow && expanded && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="absolute bottom-0 right-0 px-2 border rounded-md bg-gray-400"
          >
            hide
          </button>
        )}
      </div>


      <div>
        <CommentContainer />
      </div>
    </div>
  );
};

export default Video;
