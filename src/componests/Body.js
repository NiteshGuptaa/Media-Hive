
// Body.jsx

import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import Sidebar from "./Sidebar";
import ButtonList from "../ButtonList"; // <-- import here

const Body = () => {
  const isMenueOpen = useSelector((store) => store.app.isMenueOpen);

  return (
    <div
      className={
        "pt-16 grid w-full overflow-x-hidden " +
        (isMenueOpen ? "grid-cols-[240px,1fr]" : "")
      } 
    >
      {/* Sidebar always visible on the left (when isMenueOpen = true) */}
      <Sidebar />

      {/* Main content area */}
      <div className="relative overflow-x-hidden">
        {/* Make ButtonList sticky if you want it pinned at the top */}
        <div className="sticky top-0 bg-white z-10 ">
          <ButtonList />
        </div>
        <div className="">
          <Outlet />

        </div>
      </div>
    </div>
  );
};

export default Body;
