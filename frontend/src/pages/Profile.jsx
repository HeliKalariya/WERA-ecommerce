import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

const Profile = () => {
  const { token, backendUrl, navigate } = useContext(ShopContext);
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    address: { street: "", city: "", zipCode: "", country: "" }, // Initialize address as an object
  });
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch Profile on Component Mount
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          toast.error("You need to be logged in to access this page.");
          navigate("/login");
          return;
        }

        // Make a GET request to fetch user profile with token in Authorization header
        const response = await axios.get("http://localhost:4000/api/user/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log("User Profile Response:", response.data);

        if (response.data && response.data.profile) {
          setUser(response.data.profile);
        } else {
          toast.error("Profile data is unavailable.");
        }
      } catch (error) {
        console.error("Error fetching user profile:", error.response?.data || error.message);
        toast.error("Failed to load profile data");
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchUserProfile();
    } else {
      navigate("/login"); // If no token, redirect to login page
    }
  }, [token, backendUrl, navigate]);

  // ✅ Handle Input Changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // If the field is part of the address, update the address object
    if (name.includes("address")) {
      setUser((prevUser) => ({
        ...prevUser,
        address: {
          ...prevUser.address,
          [name.split(".")[1]]: value, // Dynamically update specific address field
        },
      }));
    } else {
      setUser((prevUser) => ({
        ...prevUser,
        [name]: value,
      }));
    }
  };

  // ✅ Save Profile Changes
  const handleSaveProfile = async () => {
    try {
      const response = await axios.put(
        backendUrl + "/api/user/profile",
        user,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (response.data.success) {
        toast.success("Profile updated successfully!");
        setIsEditing(false); // Exit editing mode
      } else {
        toast.error(response.data.message || "Failed to update profile");
      }
    } catch (error) {
      console.error("Error saving profile:", error.response?.data || error.message);
      toast.error("Failed to update profile");
    }
  };

  // ✅ If Loading
  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <form
      onSubmit={(e) => e.preventDefault()} // Prevent default form submission
      className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800"
    >
      <div className="inline-flex items-center gap-2 mb-2 mt-10">
        <p className="prata-regular text-3xl">My Profile</p>
        <hr className="border-none h-[1.5px] w-8 bg-gray-800" />
      </div>

      {/* Profile Fields */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-1 gap-4">
        {/* Name */}
        <div className="flex flex-row gap-9">
          <label className="font-semibold text-sm mb-2" htmlFor="name">
            Name:
          </label>
          <input
            onChange={handleInputChange}
            value={user.name}
            name="name"
            type="text"
            className="w-full px-3 py-2 border border-gray-800"
            placeholder="Name"
            disabled={!isEditing}
          />
        </div>

        {/* Email */}
        <div className="flex flex-row gap-10">
          <label className="font-semibold text-sm mb-2" htmlFor="email">
            Email:
          </label>
          <input
            onChange={handleInputChange}
            value={user.email}
            name="email"
            type="email"
            className="w-full px-3 py-2 border border-gray-800"
            placeholder="Email"
            disabled
          />
        </div>

        {/* Phone */}
        <div className="flex flex-row gap-9">
          <label className="font-semibold text-sm mb-2" htmlFor="phone">
            Phone:
          </label>
          <input
            onChange={handleInputChange}
            value={user.address.phone}
            name="address.phone"
            type="tel"
            className="w-full px-3 py-2 border border-gray-800"
            placeholder="Phone"
            disabled={!isEditing}
          />
        </div>

        {/* Address Fields */}
        <div className="w-full space-y-4 ">
          <div className="flex flex-row gap-9">
            <label className="font-semibold text-sm mb-2" htmlFor="street">
              Street:
            </label>
            <input
              onChange={handleInputChange}
              value={user.address.street}
              name="address.street"
              type="text"
              className="w-full px-3 py-2 border border-gray-800"
              placeholder="Street"
              disabled={!isEditing}
            />
          </div>

          <div className="flex flex-row gap-13">
            <label className="font-semibold text-sm mb-2" htmlFor="city">
              City:
            </label>
            <input
              onChange={handleInputChange}
              value={user.address.city}
              name="address.city"
              type="text"
              className="w-full px-3 py-2 border border-gray-800"
              placeholder="City"
              disabled={!isEditing}
            />
          </div>

          <div className="flex flex-row gap-5">
            <label className="font-semibold text-sm mb-2" htmlFor="zipcode">
              ZipCode:
            </label>
            <input
              onChange={handleInputChange}
              value={user.address.zipcode}
              name="address.zipcode"
              type="text"
              className="w-full px-3 py-2 border border-gray-800"
              placeholder="Zip Code"
              disabled={!isEditing}
            />
          </div>

          <div className="flex flex-row gap-5">
            <label className="font-semibold text-sm mb-2" htmlFor="country">
              Country:
            </label>
            <input
              onChange={handleInputChange}
              value={user.address.country}
              name="address.country"
              type="text"
              className="w-full px-3 py-2 border border-gray-800"
              placeholder="Country"
              disabled={!isEditing}
            />
          </div>
        </div>
      </div>

      {/* Edit/Save Buttons */}
      <div className="w-full flex justify-between text-sm mt-4">
        {isEditing ? (
          <p onClick={handleSaveProfile} className="cursor-pointer text-blue-500">
            Save Changes
          </p>
        ) : (
          <p onClick={() => setIsEditing(true)} className="cursor-pointer text-blue-500">
            Edit Profile
          </p>
        )}
      </div>

      {/* Conditional rendering of Save Button */}
      {isEditing && (
        <button
          type="button"
          onClick={handleSaveProfile}
          className="bg-black text-white font-light px-8 py-2 mt-4"
        >
          Save Changes
        </button>
      )}
    </form>
  );
};

export default Profile;
