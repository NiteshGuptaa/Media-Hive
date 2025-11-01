import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { toggleMenue } from "../utils/appSlice";



const Sidebar = () => {
    const dispatch = useDispatch();
    const isMenueOpen = useSelector(store => store.app.isMenueOpen);
    const [activeCatigory ,setActiveCatetory] = useState("Home");


    // Detect screen size and close sidebar if it's mobile
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768 && isMenueOpen) {
                dispatch(toggleMenue());
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize(); // Run on mount to check initial screen size

        return () => window.removeEventListener("resize", handleResize);
    }, [isMenueOpen, dispatch]);


    if (!isMenueOpen) return null;
    return (
        <div className="   col-span-1  w-[200px] h-screen py-1 px-2  overflow-y-auto scrollbar-thin  scrollbar-thin ">
            <ul className="align-middle text-sm">
                <Link to={"/"} className=" w-full">
                   <div onClick={()=> setActiveCatetory("Home")} className={'hover:bg-gray-200 pl-3  py-2  rounded-lg ' + (activeCatigory === "Home"? "bg-gray-300" : "") }> Home </div> 
                </Link>
                
                <Link to={"/search/shorts"} className=" w-full"><div onClick={()=> setActiveCatetory("Shorts")} className={'hover:bg-gray-200 pl-3  py-2 rounded-lg ' + (activeCatigory === "Shorts"? "bg-gray-300" : "") }> Shorts </div> </Link>
                <Link to={"/popular-videos"} className=" w-full"><div onClick={()=> setActiveCatetory("popular-video")} className={'hover:bg-gray-200  pl-3 py-2 rounded-lg ' + (activeCatigory === "popular-video"? "bg-gray-300" : "") }> Popular Video </div> </Link>
                <Link to={"/search/Live"} className=" w-full"><div onClick={()=> setActiveCatetory("Live")} className={'hover:bg-gray-200  pl-3 py-2 rounded-lg ' + (activeCatigory === "Live"? "bg-gray-300" : "") }> Live </div> </Link>

            </ul>
                      
            <p className=" mt-3 border border-b-0 border-gray-400"></p>


            <Link to={"/"} className=" w-full" ><div onClick={()=> setActiveCatetory('You')} className={'hover:bg-gray-200 mt-1  py-2 rounded-lg ' + (activeCatigory === "You"? "bg-gray-300" : "") }> You </div> </Link>
            <ul className=" align-middle text-sm">
                <Link to={"/history"} className=" w-full" ><div onClick={()=> setActiveCatetory('History')} className={'hover:bg-gray-200  pl-3 py-2  rounded-lg ' + (activeCatigory === "History"? "bg-gray-300" : "") }> History </div> </Link>
                <Link to={"/playlist"} className=" w-full" ><div onClick={()=> setActiveCatetory("Playlist")} className={'hover:bg-gray-200  pl-3 py-2 rounded-lg ' + (activeCatigory === "Playlist"? "bg-gray-300" : "") }> PlayList </div> </Link>
                <Link to={"/"} className=" w-full" ><div onClick={()=> setActiveCatetory("Vidos")} className={'hover:bg-gray-200 pl-3  py-2 rounded-lg ' + (activeCatigory === "Vidos"? "bg-gray-300" : "") }> Video </div> </Link>
                <Link to={"/watch-latter"} className=" w-full" ><div onClick={()=> setActiveCatetory("Watch Later")} className={'hover:bg-gray-200  pl-3 py-2 rounded-lg ' + (activeCatigory === "Watch Later"? "bg-gray-300" : "") }> Watch Later </div> </Link>
                <Link to={"/likes"} className=" w-full" ><div onClick={()=> setActiveCatetory("Likes")} className={'hover:bg-gray-200  pl-3 py-2 rounded-lg ' + (activeCatigory === "Likes"? "bg-gray-300" : "") }> Likes </div> </Link>

            </ul>
        </div>
    )
}
export default Sidebar;