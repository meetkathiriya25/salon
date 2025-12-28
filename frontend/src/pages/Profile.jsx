import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserEdit } from "react-icons/fa";
import api from "../api";
import toast from "react-hot-toast";

export default function Profile() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    userId: "",
    name: "",
    email: "",
    phone: "",
  });
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUserData({
        userId: parsedUser.userId || "",
        name: parsedUser.name || "",
        email: parsedUser.email || "",
        phone: parsedUser.phone || "",
      });
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      // Update API call
      const res = await api.put(`/update-user/${userData.userId}`, {
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
      });

      toast.success("Profile updated successfully!");

      // Update localStorage
      localStorage.setItem("user", JSON.stringify(userData));

      // Disable edit mode
      setEditMode(false);
    } catch (err) {
      console.error(err);
      toast.error("Profile update failed!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAVBAR */}
      <div className="flex justify-between items-center px-10 py-4 bg-white border-b">
        <div
          className="text-xl flex font-bold cursor-pointer"
          onClick={() => navigate("/home")}
        >
          <div className="h-7 w-7 mr-2 rounded-md bg-slate-900"></div>
          Glow & Shine
        </div>
      </div>

      {/* PROFILE CARD */}
      <div className="flex justify-center mt-16">
        <div className="bg-gray-200 w-[900px] rounded-2xl p-10 relative">
          {/* Profile Icon */}
          <div className="absolute -top-16 left-1/2 -translate-x-1/2">
            <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center border">
              <FaUserEdit size={50} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 mt-20">
            <div>
              <label className="text-sm">Username</label>
              <input
                name="name"
                value={userData.name}
                onChange={handleChange}
                disabled={!editMode}
                placeholder="Enter username"
                className="w-full mt-1 p-3 rounded-xl"
              />
            </div>

            <div>
              <label className="text-sm">Your Email</label>
              <input
                name="email"
                value={userData.email}
                onChange={handleChange}
                disabled={!editMode}
                placeholder="Enter email"
                className="w-full mt-1 p-3 rounded-xl"
              />
            </div>

            <div>
              <label className="text-sm">Phone</label>
              <input
                name="phone"
                value={userData.phone}
                onChange={handleChange}
                disabled={!editMode}
                placeholder="Enter phone"
                className="w-full mt-1 p-3 rounded-xl"
              />
            </div>

            <div>
              <label className="text-sm">Password</label>
              <input
                type="password"
                value="********"
                disabled
                className="w-full mt-1 p-3 rounded-xl"
              />
            </div>
          </div>

          <div className="flex justify-center mt-10 gap-4">
            {!editMode ? (
              <button
                onClick={() => setEditMode(true)}
                className="bg-black text-white px-10 py-2 rounded-lg"
              >
                Edit
              </button>
            ) : (
              <>
                <button
                  onClick={handleSave}
                  className="bg-black text-white px-10 py-2 rounded-lg"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditMode(false)}
                  className="border px-10 py-2 rounded-lg"
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
