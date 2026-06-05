import { useContext, useState, useEffect } from "react";
import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";
import Title from "../components/Title";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

const PlaceOrder = () => {
  const [method, setMethod] = useState("cod"); // Only COD available
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const { navigate, backendUrl, token, cartItems, setCartItems, getCartAmount, delivery_fee, products } = useContext(ShopContext);

  useEffect(() => {
    const fetchUserProfile = async () => {
      const token = localStorage.getItem('token');

      if (!token) {
        console.error("No token found.");
        toast.error("Please login to fetch your profile.");
        return;
      }
      try {
        const response = await axios.get(`${backendUrl}/api/user/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.data && response.data.profile) {
          const userProfile = response.data.profile;
          setFormData({
            name: userProfile.name || "",
            email: userProfile.email || "",
            street: userProfile.address?.street || "",
            city: userProfile.address?.city || "",
            state: userProfile.address?.state || "",
            zipcode: userProfile.address?.zipcode || "",
            country: userProfile.address?.country || "",
            phone: userProfile.address?.phone || "",
          });
        }
      } catch (error) {
        console.error("Error fetching user profile:", error);
        toast.error("Failed to fetch user profile.");
      }
    };

    fetchUserProfile();
  }, [token, backendUrl]);

  const onchangeHandler = (event) => {
    const { name, value } = event.target;
    setFormData((data) => ({ ...data, [name]: value }));
  };

  const saveAddressToProfile = async () => {
    if (!token) {
      toast.error("Unauthorized: No token provided.");
      console.error("Error: No token found in headers.");
      return;
    }
    try {
      await axios.put(
        `${backendUrl}/api/user/profile`,
        {
          name: formData.name,
          address: {
            street: formData.street,
            city: formData.city,
            state: formData.state,
            zipcode: formData.zipcode,
            country: formData.country,
            phone: formData.phone,
          }
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (error) {
      console.error("Error saving address:", error);
      toast.error("Failed to save address.");
    }
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (!cartItems || Object.keys(cartItems).length === 0) {
      toast.error("Your cart is empty.");
      return;
    }

    try {
      let orderItems = [];

      for (const productId in cartItems) {
        for (const size in cartItems[productId]) {
          for (const color in cartItems[productId][size]) {
            if (cartItems[productId][size][color] > 0) {
              const productInfo = products.find((product) => String(product._id) === String(productId));

              if (productInfo) {
                const productImage = productInfo.images?.[color]?.[0] || assets.placeholder_image;

                orderItems.push({
                  productId: productInfo._id,
                  name: productInfo.name,
                  price: productInfo.price,
                  image: productImage,
                  size: size,
                  color: color,
                  quantity: cartItems[productId][size][color],
                });
              }
            }
          }
        }
      }

      if (orderItems.length === 0) {
        toast.error("No valid items in the order.");
        return;
      }

      await saveAddressToProfile();

      let orderData = {
        name: formData.name,
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_fee,
        paymentMethod: method,
      };

      const response = await axios.post(`${backendUrl}/api/order/place`, orderData, {
        headers: { token },
      });

      if (response.data.success) {
        toast.success("Order placed successfully!");
        localStorage.removeItem('cartItems');
        setCartItems({});
        navigate("/orders");
      } else {
        toast.error(response.data.message || "Failed to place order.");
      }
    } catch (error) {
      console.error("Error placing order:", error);
      toast.error("Failed to place order. Please try again.");
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t">
      {/* Left Side - Delivery Information */}
      <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
        <div className="text-xl sm:text-2xl my-3">
          <Title text1={"DELIVERY"} text2={"INFORMATION"} />
        </div>
        <input
          required
          onChange={onchangeHandler}
          name="name"
          value={formData.name}
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          type="text"
          placeholder="Full Name"
        />
        <input
          required
          onChange={onchangeHandler}
          name="email"
          value={formData.email}
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          type="email"
          placeholder="Email address"
        />
        <input
          required
          onChange={onchangeHandler}
          name="street"
          value={formData.street}
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          type="text"
          placeholder="Street"
        />
        <div className="flex gap-3">
          <input
            required
            onChange={onchangeHandler}
            name="state"
            value={formData.state}
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text"
            placeholder="State"
          />
          <input
            required
            onChange={onchangeHandler}
            name="city"
            value={formData.city}
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text"
            placeholder="City"
          />
        </div>
        <div className="flex gap-3">
          <input
            required
            onChange={onchangeHandler}
            name="zipcode"
            value={formData.zipcode}
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="number"
            placeholder="Zipcode"
          />
          <input
            required
            onChange={onchangeHandler}
            name="country"
            value={formData.country}
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text"
            placeholder="Country"
          />
        </div>
        <input
          onChange={onchangeHandler}
          name="phone"
          value={formData.phone}
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          type="number"
          placeholder="Phone Number"
        />
      </div>

      {/* Right Side - Order Summary and Payment */}
      <div className="mt-8">
        <div className="mt-8 min-w-80">
          <CartTotal />
        </div>
        <div className="mt-12">
          <Title text1={"PAYMENT"} text2={"METHOD"} />
          <div className="border p-2 px-3 cursor-pointer flex items-center gap-3">
            <div className={`min-w-3.5 h-3.5 border rounded-full bg-green-400`}></div>
            <p className="text-gray-500 text-sm font-medium mx-4">CASH ON DELIVERY</p>
          </div>
        </div>
        <div className="w-full text-end mt-8">
          <button type="submit" className="bg-black text-white px-16 py-3">
            PLACE ORDER
          </button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;