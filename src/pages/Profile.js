import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { auth } from "../utils/firebase";
import { removeUser } from "../utils/userSlice"; 
// const Banner = "data:image/jpeg;base64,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"
const Banner = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4Z6qoBEIPR5NtnXVPqSf-Z_fvlb5dOdje_w&s"
function Profile() {
  const dispatch = useDispatch();
  const userData = useSelector((store) => store.userSlice.user);
  console.log(userData);
  const navigate = useNavigate();

  useEffect(() => {
    // console.log("profile page ")
    const storedUser = JSON.parse(localStorage.getItem("user"));
    // console.log(storedUser)
    if (!storedUser) {
      // console.log("y r not login so navigiaitn to /login");
      navigate("/login");
    }
  }, [userData, navigate]);

  // Handle user logout
  async function handleLogout() {
    console.log("handle log out fun executed")
    try {
      // await auth.signOut();
      dispatch(removeUser()); // Clear Redux state
      navigate("/");
      console.log("navigated to the /")
    } catch (error) {
      console.log("error happen in logout")
      console.error("Error logging out:", error.message);
    }
  }

  if (!userData) return null; // Prevent rendering if not logged in

  return (
    // <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-orange-500 to-purple-600 p-4">
    <div className="flex items-center justify-center min-h-screen bg-ur p-4"  style={{backgroundImage: `url(${Banner})`, backgroundPosition:'center', backgroundSize:"cover", backgroundAttachment: 'fixed'}}>
      <div className="bg-white p-6 rounded-2xl shadow-2xl w-full max-w-md text-center transition-transform transform hover:scale-105">
        <div className="flex justify-center mb-4">
          <img
            src={userData?.photo || "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQycpUJ3ZthUXax2SBqN96C4xh1C4tyA7XbPA&s"}
            alt="User Avatar"
            className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-blue-500 shadow-lg"
          />
        </div>
        <h3 className="text-2xl font-bold text-gray-800">
          Welcome, {userData.username} 🙏
        </h3>
        <div className="mt-4 text-gray-700">
          <p className="font-semibold">Email: {userData.email}</p>
          <p className="font-semibold">User Name: {userData.username}</p>
        </div>
        <button
          onClick={handleLogout}
          className="mt-6 px-6 py-2 bg-red-500 text-white font-bold rounded-lg shadow-md hover:bg-red-600 transition-all"
        >
          Logout
        </button>
        <Link to="/">
          <button className="mt-6 px-6 ml-4 py-2 bg-blue-500 text-white font-bold rounded-lg shadow-md hover:bg-blue-600 transition-all">
            Go to Home
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Profile;
