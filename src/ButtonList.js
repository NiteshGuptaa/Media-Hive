import React, { useRef, useState, useEffect } from "react";
import Button from "./componests/Button";
import { Link } from "react-router-dom";

const ButtonList = () => {
  const containerRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

  // Update arrow visibility based on scroll position
  const updateArrows = () => {
    const container = containerRef.current;
    if (!container) return;
    setShowLeftArrow(container.scrollLeft > 0);
    setShowRightArrow(container.scrollLeft + container.clientWidth < container.scrollWidth);
  };

  useEffect(() => {
    updateArrows(); // Check on mount
    const container = containerRef.current;
    container.addEventListener("scroll", updateArrows);
    window.addEventListener("resize", updateArrows);
    return () => {
      container.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, []);

  const scrollLeft = () => {
    containerRef.current.scrollBy({ left: -150, behavior: "smooth" });
  };

  const scrollRight = () => {
    containerRef.current.scrollBy({ left: 150, behavior: "smooth" });
  };

  return (
    <div className="relative flex items-center">
      {showLeftArrow && (
        <button
          onClick={scrollLeft}
          className=" absolute left-0 z-10 p-2 bg-gray-200 rounded-full"
        >
          &#8592;
        </button>
      )}
      <div
        ref={containerRef}
        className="flex overflow-x-auto whitespace-nowrap scrollbar-hide "
      >
        <Link to={"/search/"+ "music"} ><Button value="Music" /></Link>
        <Link to={"/search/"+ "T-Series"} ><Button value="T-Series" /></Link>
        <Link to={"/search/"+ "Mixed"} ><Button value="Mixed" /></Link>
        <Link to={"/search/"+ "New To You"} ><Button value="New To You" /></Link>
        <Link to={"/search/"+ "Arijit Singh"} ><Button value="Arijit Singh" /></Link>
        <Link to={"/search/"+ "Shreya Ghoshal"} ><Button value="Shreya Ghoshal" /></Link>
        <Link to={"/search/"+ "Game"} ><Button value="Game" /></Link>
        <Link to={"/search/"+ "Cricket"} ><Button value="Cricket" /></Link>
        <Link to={"/search/"+ "News"} ><Button value="News" /></Link>
        <Link to={"/search/"+ "Comedy"} ><Button value="Comedy" /></Link>
        <Link to={"/search/"+ "Web Series"} ><Button value="Web Series" /></Link>
        <Link to={"/search/"+ "Programming"} ><Button value="Programming" /></Link>
        <Link to={"/search/"+ "Dances"} ><Button value="Dances" /></Link>
        <Link to={"/search/"+ "Samay Raina"} ><Button value="Samai Raina" /></Link>
        <Link to={"/search/"+ "Podcast"} ><Button value="Podcast" /></Link>
        <Link to={"/search/"+ "Romantic Songs"} ><Button value="Romantic Songs" /></Link>
        <Link to={"/search/"+ "Live"} ><Button value="Live" /></Link>
        <Link to={"/search/"+ "movie"} ><Button value="movie" /></Link>
        <Link to={"/search/"+ "Tranding"} ><Button value="Tranding" /></Link>
        <Link to={"/search/"+ "medecine"} ><Button value="Medicine" /></Link>
        <Link to={"/search/"+ "KBC"} ><Button value="KBC" /></Link>
        <Link to={"/search/"+ "Highlight"} ><Button value="Highlight" /></Link>
        <Link to={"/search/"+ "Maths"} ><Button value="Maths" /></Link>
        <Link to={"/search/"+ "coding"} ><Button value="coding" /></Link>
        <Link to={"/search/"+ "ai"} ><Button value="AI" /></Link>
      </div>
      {showRightArrow && (
        <button
          onClick={scrollRight}
          className="absolute right-0 z-10 p-[5px] bg-gray-200 rounded-full"
        >
          &#8594;
        </button>
      )}
    </div>
  );
};

export default ButtonList;
