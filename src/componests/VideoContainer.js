import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import VideoCard from "./VideoCard";
import VideoCardShimmerUi from "./VideoCardShimmerUi";
import { GOOGLE_API_KEY } from "../utils/constants";

const VideoContainer = () => {
  const [videosList, setVideosList] = useState([]);
  const [filteredVideosList, setFilteredVideosList] = useState([]);
  const [showShimmer, setShowShimmer] = useState(false);

  // Track the nextPageToken for pagination
  const [nextPageToken, setNextPageToken] = useState("");

  // We'll fetch 8 items at a time
  const maxResults = 8;

  // The search text from Redux
  const videoContent = useSelector((store) => store.videoContent.videoName);

  // A ref for the scrollable container
  const containerRef = useRef(null);

  useEffect(() => {
    // Fetch the first batch on mount
    fetchVideos();
  }, []);

  // Attach scroll event to the container
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      // If we are at the bottom AND there's a nextPageToken
      if (
        container.scrollTop + container.clientHeight >= container.scrollHeight &&
        nextPageToken
      ) {
        console.log("Reached the end of the videos container. Fetch more...");
        fetchVideos(); // fetch next page
      }
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [nextPageToken]);

  // Filter videos whenever videoContent changes
  useEffect(() => {
    if (!videoContent) {
      setFilteredVideosList(videosList);
    } else {
      const filtered = videosList.filter((video) =>
        video.snippet.description
          .toLowerCase()
          .includes(videoContent.toLowerCase())
      );
      setFilteredVideosList(filtered);
    }
  }, [videoContent, videosList]);

  const fetchVideos = async () => {
    setShowShimmer(true);

    try {
      const url = new URL("https://youtube.googleapis.com/youtube/v3/videos");
      url.searchParams.set("part", "snippet,contentDetails,statistics");
      url.searchParams.set("chart", "mostPopular");
      url.searchParams.set("regionCode", "IN");
      url.searchParams.set("maxResults", maxResults);
      url.searchParams.set("key", GOOGLE_API_KEY);
      if (nextPageToken) {
        url.searchParams.set("pageToken", nextPageToken);
      }

      const response = await fetch(url.toString());
      const json = await response.json();

      // If the API returned items, append them
      if (json.items) {
        setVideosList((prev) => [...prev, ...json.items]);
        // If user isn't filtering, also append to filtered list
        if (!videoContent) {
          setFilteredVideosList((prev) => [...prev, ...json.items]);
        }
      }

      // Update nextPageToken for future requests
      setNextPageToken(json.nextPageToken || "");
    } catch (error) {
      console.error("Error fetching videos:", error);
    } finally {
      // Hide shimmer after fetch
      setTimeout(() => {
        setShowShimmer(false);
      }, 3000);
    }
  };

  return (
    <div
      ref={containerRef}
      className="h-screen overflow-y-auto overflow-x-hidden flex flex-wrap"
    >
      {filteredVideosList.map((video) => (
        <Link to={"/watch?v=" + video.id} key={video.id}>
          <VideoCard info={video} />
        </Link>
      ))}

      {showShimmer && <VideoCardShimmerUi />}
    </div>
  );
};

export default VideoContainer;


