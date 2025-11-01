import React from 'react';
import { FaUserCircle } from "react-icons/fa";
import { Link } from 'react-router-dom';

const ResponsiveMenu = ({ showMenu, setShowMenu }) => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    console.log(storedUser);
    // Close menu when clicking outside
    const handleOutsideClick = (e) => {
        if (e.target.id === "menu-overlay") {
            setShowMenu(false);
        }
    };

    return (
        <>
            {showMenu && (
                <div
                    id="menu-overlay"
                    className=" z-50 fixed inset-0 bg-black bg-opacity-50"
                    onClick={handleOutsideClick}
                >
                    <div
                        className={`${showMenu ? "left-0" : "-left-[100%]"} fixed bottom-0 top-0 z-20 flex h-screen w-[75%] flex-col justify-between bg-white px-8 pb-6 pt-16 text-black md:hidden rounded-r-xl shadow-md`}
                        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
                    >
                        <div>
                            {/* Showing greeting */}
                            <div className='flex items-center justify-start gap-3'>
                                <Link to="/profile"><FaUserCircle size={50} /></Link>
                                <div>
                                    <h1>{storedUser ? storedUser.username : "Hello User"}</h1>
                                    <h1 className='text-sm text-slate-500'>Premium User</h1>
                                </div>
                            </div>
                            {/* Displaying item list */}
                            <nav className='mt-12'>
                                <ul className='flex flex-col space-y-4 text-xl'>
                                    <Link to={`/history`}><button onClick={() => { setShowMenu(false) }}>History</button></Link>
                                    <Link to={`/watch-latter`}><button onClick={() => { setShowMenu(false) }}>Watch Latter</button></Link>
                                    <Link to={`/playlist`}><button onClick={() => { setShowMenu(false) }}>Playlist</button></Link>
                                    <Link to={`/likes`}><button onClick={() => { setShowMenu(false) }}>Likes</button></Link>
                                    <Link to={`/`}><button onClick={() => { setShowMenu(false) }}>Home</button></Link>
                                    
                                    <Link to='/login'>
                                        <button onClick={() => setShowMenu(false)} className='bg-red-500 text-white px-4 py-1 rounded-md'>Login</button>
                                    </Link>
                                </ul>
                            </nav>
                        </div>
                        <div className=''>
                            <h1>Made with ❤️ by Abhishek Gupta</h1>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ResponsiveMenu;

