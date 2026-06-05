import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";
import { backendUrl } from "../App";

const ShippedOrders = ({ token }) => {
  const [orders, setOrders] = useState([]);

  const fetchShippedOrders = async () => {
    if (!token) {
      toast.error("Admin not logged in!");
      return;
    }
    try {
      const response = await axios.post(
        backendUrl + "/api/order/list",
        {},
        { headers: { token } }
      );

      if (response.data.success) {
        const shippedOrders = response.data.orders.filter(order =>
          order.status.toLowerCase() === "shipped" || order.status.toLowerCase() === "packing"
        );
        setOrders(shippedOrders.reverse());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchShippedOrders();
  }, [token]);

  return (
    <div className="p-4 sm:p-6">
      <h3 className="text-2xl font-semibold mb-4 text-center sm:text-left">
        Shipped & Packing Orders
      </h3>

      {orders.length > 0 ? (
        <div className="grid gap-6">
          {orders.map((order, orderIndex) => (
            <div
              key={orderIndex}
              className="p-4 border rounded-lg shadow-md bg-white"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <img className="w-5 h-3 md:w-8 md:h-8" src={assets.parcel_icon} alt="Order" />
                  <h4 className="font-semibold md:text-lg text-xs ">Order #{order._id}</h4>
                </div>
                <p className="text-sm text-gray-500 mt-2 sm:mt-0">
                  {new Date(order.date).toLocaleDateString()}
                </p>
              </div>

              <div className="mt-4 grid gap-4">
                {order.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 border-b pb-2">
                    <img
                      className="w-16 h-16 border rounded-md"
                      src={item.image || assets.placeholder_image}
                      alt={item.name}
                    />
                    <div className="text-sm">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-gray-700">Size: {item.size}</p>
                      <p className="text-gray-700">Qty: {item.quantity} | Price: ₹{item.price}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 text-sm">
                <div className="flex flex-col sm:flex-row sm:justify-between">
                  <p><span className="font-semibold">Total Amount:</span> ₹{order.amount}</p>
                  <p><span className="font-semibold">Payment:</span> <span className={order.payment ? "text-green-500" : "text-red-500"}>{order.payment ? 'Paid' : 'Pending'}</span></p>
                </div>
              </div>

              <div className="mt-2 text-sm text-gray-700">
                <p className="font-semibold">Shipping Address:</p>
                <p>{order.address.name}</p>
                <p>{order.address.street}, {order.address.city}</p>
                <p>{order.address.state}, {order.address.country} - {order.address.zipcode}</p>
                <p>Phone: {order.address.phone}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 my-10">No orders found.</p>
      )}
    </div>
  );
};

export default ShippedOrders;
