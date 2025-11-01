import { useDispatch, useSelector } from "react-redux";
import { toggleMenue } from "../utils/appSlice";
import { useEffect, useState } from "react";
import { YOUTUBE_SEARCH_API } from "../utils/constants";
import { cacheResults } from "../utils/searchSlice";
import { addVideoName } from "../utils/videoContentSlice";
import { Link, useNavigate } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import { HiMenuAlt1, HiMenuAlt3 } from "react-icons/hi";
import ResponsiveMenu from "./ResponsiveMenu";


const Head = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [searchQueryResults, setSearchQueryResults] = useState([]);
    const [showQueryResults, setShowQueryResults] = useState(false);
    // This state controls the mobile search view.
    const [showMobileSearch, setShowMobileSearch] = useState(false);
    const [showMenu, setShowMenu] = useState(false);


    const searchCache = useSelector((store) => store.search);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        // Call API 200ms after the user stops typing (if query exists)
        const timer = setTimeout(() => {
            if (searchQuery) {
                if (searchCache[searchQuery]) {
                    console.log("cashe me data he== " + searchQuery + " -- " + searchCache[searchQuery])
                    setSearchQueryResults(searchCache[searchQuery]);
                } else {
                    getSearchSuggestion();
                }
            }
        }, 200);

        return () => {
            clearTimeout(timer);
        };
    }, [searchQuery]);

    const getSearchSuggestion = async () => {
        try {
            const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
            const json = await data.json();
            setSearchQueryResults(json[1]);
            dispatch(
                cacheResults({
                    [searchQuery]: json[1],
                })
            );
        } catch (error) {
            console.error("Error fetching suggestions:", error);
        }
    };

    const toggleMenu = () => {
        setShowMenu(!showMenu);
    };

    const toggleMenueHandler = () => {
        dispatch(toggleMenue());
    };

    // Handle search selection (navigates to /search/{query})
    const handleSearchSelect = (query) => {
        dispatch(addVideoName(query));
        setShowQueryResults(false);
        setShowMobileSearch(false);
        setSearchQuery("");
        navigate(`/search/${query}`);
    };

    return (
        <>
            {/* 
        The Header Bar is fixed.
        For laptop (md and above), we show:
          - Left: Hamburger + YouTube logo
          - Center: Full search bar
          - Right: User icon
        For mobile (below md), we conditionally show two layouts.
      */}
            <div className="fixed bg-white z-50 w-full shadow-lg px-4 py-2 h-14 flex items-center justify-between">
                {/* Laptop view */}
                <div className="loptopView hidden md:flex w-full items-center justify-between">
                    {/* Left */}
                    <div className="flex items-center space-x-1">
                        <img
                            onClick={toggleMenueHandler}
                            className="w-8 object-contain cursor-pointer"
                            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAACgCAMAAAC8EZcfAAAARVBMVEX///8AAAD19fXo6OhDQ0Pv7+9JSUkbGxu8vLzJycmMjIz4+PjBwcGCgoJRUVFzc3MmJiaZmZkgICBeXl56enplZWVWVlaT91pBAAABgElEQVR4nO3b246CMBhFYebASSkqHt7/UWeYCdaLtmK82JtkfU+wEkMtP21VAQAAAAAAAOvtP2X2z+vqITStTBOGutzXNx9iTV/qC+q8Wcj37dRt/3a5vk5dtugyz8eoDluM6SelV3dF6QfloM6KDsnAozorOiYD1VWPthk4qauiKRl4UWdF6T8Tm3U6t1LXN3XX4pbZ0gzqsMWQ7vPfLFTVSd02O+X7fv+P5WvNVNywzonX8VtmvD7L+1PLrKkDAAAA8J76S2bNnr8L50bmHDLj6bu+Vb92tsX3OovRQmGwYNG35e8k7uM3m+lbbv5mNAK+JAP5TvKCbQba/8T2D4n9MmO/UNv/1flvFkwKC33+G9bKfss/M39pAgAAAPAm76NR5ofL3I/nuR9wtBgsFEYLNvO3zCFbn/skmfGbzfQtN38zGgGnj8rLV5gofdlAXfVom4H230nsL13ZX1vzWagzF/98VuoNfydxv77rfwHa/wr5zPsSPgAAAAAAAHD3AycCPgunKl+TAAAAAElFTkSuQmCC"
                            alt="hamburger"
                        />
                        {/* <img
                            className="w-[120px] object-contain"
                            src=""
                            alt="app Logo"
                        /> */}
                        <Link to='/'><h3 className="pl-5  font-bold text-2xl text-red-800">MediaHive</h3></Link>
                    </div>
                    {/* Center: Full search bar */}
                    <div className="flex-1 flex justify-center">
                        <input
                            className="px-2 border border-black w-96 rounded-l-full focus:outline-none"
                            type="text"
                            placeholder="Search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onFocus={() => setShowQueryResults(true)}
                            onBlur={() => setTimeout(() => setShowQueryResults(false), 200)}
                        />
                        <button
                            onMouseDown={() => handleSearchSelect(searchQuery)}
                            className="border text-xl text-center pl-2 border-black rounded-r-full bg-gray-100 w-10"
                        >
                            <CiSearch />
                        </button>
                    </div>
                    {/* Right: User icon */}
                    <div>
                        <Link to="/profile" >
                            <img
                                className="w-8 object-contain"
                                src="data:image/png;base64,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"
                                alt="user icon"
                            />
                        </Link>

                    </div>
                </div>

                {/* Mobile view */}
                <div className="flex md:hidden w-full items-center justify-between">
                    {showMobileSearch ? (
                        // When mobile search is active, show back arrow and expanded search bar.
                        <>
                            {/* Back Arrow Button */}
                            <button
                                onClick={() => setShowMobileSearch(false)}
                                className="px-2 text-5xl "
                            >
                                ←
                            </button>
                            {/* Expanded search bar (80% width) */}
                            <input
                                className="px-2 border border-black w-[80%] rounded-full focus:outline-none"
                                type="text"
                                placeholder="Search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onFocus={() => setShowQueryResults(true)}
                                onBlur={() => setTimeout(() => setShowQueryResults(false), 200)}
                            />
                            {/* (No user icon here) */}
                        </>
                    ) : (
                        // Default mobile header: YouTube logo on left, search and user icons on right.
                        <>
                            <div>
                               
                                <Link to='/'><h3 className="pl-5  font-bold text-2xl text-red-800">MediaHive</h3></Link>

                            </div>
                            <div className="flex items-center space-x-2 text-xl">
                                <button
                                    onClick={() => setShowMobileSearch(true)}
                                    className="p-2 text-2xl font-bold"
                                >
                                    < CiSearch />
                                </button>
                                <button className="">
                                    {/* Mobile hamburger icon */}
                                    {showMenu ? (
                                        <HiMenuAlt1
                                            onClick={toggleMenu}
                                            className="cursor-pointer transition-all md:hidden"
                                            size={30}
                                        />
                                    ) : (
                                        <HiMenuAlt3
                                            onClick={toggleMenu}
                                            className="cursor-pointer transition-all md:hidden"
                                            size={30}
                                        />
                                    )}
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Suggestion List for Laptop (or mobile when not in search mode) */}
            {showQueryResults && searchQueryResults.length > 0 && !showMobileSearch && (
                <div className="fixed left-0 w-full bg-white py-2 mt-5  px-5 rounded-lg shadow-lg border-gray-300 z-40">
                    <ul className="flex flex-col text-left">
                        {searchQueryResults.map((result) => (
                            <Link to={'/search/' + result} key={result}>
                                <button
                                    onMouseDown={() => handleSearchSelect(result)}
                                    className="flex items-center justify-center space-x-2 hover:bg-gray-300 my-1 px-3 text-left"
                                >
                                    <CiSearch />
                                    {result}
                                </button>
                            </Link>
                        ))}
                    </ul>
                </div>
            )}

            {/* (If needed, you can also show a mobile suggestion overlay here when showMobileSearch is true) */}
            {/* Mobile Search Input Overlay */}
            {showMobileSearch && (
                <div className="fixed top-0 left-0 w-full bg-white py-2 px-5 shadow-lg border-gray-300 z-40">

                    {showQueryResults && searchQueryResults.length > 0 && (
                        <ul className="mt-2 flex flex-col text-left">
                            {searchQueryResults.map((result) => (
                                <Link to={'/search/' + result} key={result}>
                                    <button
                                        onMouseDown={() => handleSearchSelect(result)}
                                        className="flex items-center justify-center space-x-2 hover:bg-gray-300 my-1 px-3 text-left"
                                    >
                                        <CiSearch />
                                        {result}
                                    </button>
                                </Link>
                            ))}
                        </ul>
                    )}

                    {/* Close button for mobile search overlay */}
                    {/* <button
            className="mt-2 text-blue-600 underline"
            onClick={() => setShowMobileSearch(false)}
          >
            Close
          </button> */}
                </div>
            )}

            <ResponsiveMenu showMenu={showMenu} setShowMenu={setShowMenu} />

        </>
    );
};

export default Head;

