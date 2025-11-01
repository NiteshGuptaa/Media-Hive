// import ButtonList from "../ButtonList";
// import VideoContainer from "./VideoContainer";

// const MainContaner = () => {
//   return (
//     <div className=" h-screen overflow-y-auto">
//       <div className="sticky top-0 bg-white z-10">
//         {/* <h1>Main Container</h1> */}
//         <ButtonList />
//       </div>
//       <VideoContainer />
//     </div>
//   );
// };

// export default MainContaner;



import ButtonList from "../ButtonList";
import VideoContainer from "./VideoContainer";

const MainContaner = () => {
  return (
    <div className="relative w-full">
      {/* Top area (sticky) */}
      {/* <div className="sticky top-0 bg-white z-10">
        <ButtonList />
      </div> */}

      {/* Video Container (will handle its own scrolling) */}
      <VideoContainer />
    </div>
  );
};

export default MainContaner;

