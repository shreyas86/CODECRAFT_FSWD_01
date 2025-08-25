import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("No token found. Please login.");
        return;
      }

      try {
        const res = await fetch("http://localhost:5000/api/user/finduser", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
        });

        if (res.ok) {
          const data = await res.json();
          setUser(data);
        } else {
          setError("Invalid token or user not found");
          localStorage.removeItem("token");
        }
      } catch (error) {
        setError("Server error. Please try again later.");
        console.error(error);
      }
    };

    fetchUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen px-4">
        <p className="text-red-600 font-semibold bg-red-100 px-4 py-2 rounded-lg shadow-md text-center">
          {error}
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex justify-center items-center min-h-screen px-4">
        <p className="text-gray-600 animate-pulse">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-sm sm:max-w-md md:max-w-lg text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-r from-purple-400 to-blue-500 flex items-center justify-center text-white text-2xl sm:text-3xl font-bold shadow-md">
            {user.name?.charAt(0).toUpperCase()}
          </div>

          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800">
         {user.name}
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">{user.email}</p>

          <button
            onClick={handleLogout}
            className="mt-4 bg-red-500 text-white py-2 px-6 rounded-full font-medium shadow-md hover:bg-red-600 transition duration-200 text-sm sm:text-base"
          >
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
