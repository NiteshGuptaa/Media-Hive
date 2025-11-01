import { Provider } from 'react-redux';
import './App.css';
import Body from './componests/Body';
import Head from './componests/Head';
import store from './utils/store';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import MainContaner from './componests/MainContainer';
import WatchPage from './componests/WatchPage';
import SearchResultVideos from './componests/SearchResultVideos';
import ProtectedRoute from './componests/ProtectedRoute';
import Profile from './pages/Profile';
import LoginSignUpForm from './pages/LoginSingUpForm';
import { ToastContainer } from 'react-toastify'
import WatchLatter from './pages/WatchLatter';
import Playlist from './pages/Playlist';
import Likes from './pages/Likes';
import PopularVideos from './pages/PopularVideos';
import History from './pages/History';



const appRouter = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Head />
        <Body />
      </>
    ),
    children: [
      { path: "/", element: <MainContaner /> },
      { path: "/watch", element: <WatchPage /> },
      { path: "/search/:query", element: <SearchResultVideos /> },
      { path: "/watch-latter", element: <WatchLatter /> },
      { path: "/playlist", element: <Playlist /> },
      { path: "/likes", element: <Likes /> },
      { path: "/history", element: <History /> },
      { path: "/popular-videos", element: <PopularVideos /> },
    ],
  },
  {
    path: "/login",
    element: <LoginSignUpForm /> // Login page route
  },
  {
    path: "/signup",
    element: <LoginSignUpForm /> // Signup page route
  },
  {
    path: "/profile",
    element: (
      // Protected route for Profile page
      <>
        <ProtectedRoute>
          <Profile />
        </ProtectedRoute>
      </>
    )
  },
]);

function App() {
  return (
    <Provider store={store}>
      <div className="mx-2">
        <RouterProvider router={appRouter} />
      </div>
      <ToastContainer />  
    </Provider>
  );
}

export default App;



{
  /**
   * head
   * body
   *   sidebar
   *     itmes
   *   mainContianer
   *     btns
   *     videosContainer
   */
}

