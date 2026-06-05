import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";
import { backendUrl } from "../App";

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedSize, setSelectedSize] = useState("");

  const fetchAllOrders = async () => {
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
        const sortedOrders = response.data.orders.sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        );
        setOrders(sortedOrders);
        setFilteredOrders(sortedOrders);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast.error(error.message);
    }
  };

  const approveCancelRequest = async (orderId, productId) => {
    try {
      const response = await axios.post(
        backendUrl + "/api/order/cancel/approve",
        { orderId, productId },
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success("Cancel request approved.");
        fetchAllOrders();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Error approving cancel request:", error);
      toast.error("Failed to approve cancel request.");
    }
  };

  const approveReturnRequest = async (orderId, productId) => {
    try {
      const response = await axios.post(
        backendUrl + "/api/order/return/approve",
        { orderId, productId },
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success("Return request approved.");
        fetchAllOrders();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Error approving return request:", error);
      toast.error("Failed to approve return request.");
    }
  };

  useEffect(() => {
    let filtered = [...orders];

    if (startDate || endDate) {
      filtered = filtered.filter((order) => {
        const orderDate = new Date(order.date);
        const start = startDate ? new Date(startDate) : null;
        const end = endDate ? new Date(endDate) : null;

        if (start && end) {
          return orderDate >= start && orderDate <= end;
        } else if (start) {
          return orderDate >= start;
        } else if (end) {
          return orderDate <= end;
        }
        return true;
      });
    }

    if (selectedSize) {
      filtered = filtered
        .map((order) => {
          const filteredItems = order.items.filter((item) => item.size === selectedSize);
          if (filteredItems.length > 0) {
            return { ...order, items: filteredItems };
          }
          return null;
        })
        .filter(Boolean);
    }

    setFilteredOrders(filtered);
  }, [startDate, endDate, selectedSize, orders]);

  useEffect(() => {
    fetchAllOrders();
  }, [token]);

  const statusHandler = async (event, orderId) => {
    const newStatus = event.target.value;
    try {
      const response = await axios.post(
        backendUrl + "/api/order/status",
        { orderId, status: newStatus },
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success("Order status updated!");
        fetchAllOrders();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Error updating order status:", error);
      toast.error("Failed to update order status.");
    }
  };

  return (
    <div className="p-4 sm:p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-2xl font-semibold">Order History</h3>
        <div className="bg-gray-200 px-3 py-1 rounded-full">
          <span className="font-medium">Total Orders: {filteredOrders.length}</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <label className="text-sm font-medium">From:</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="border p-2 rounded-md text-gray-700"
          />
          <label className="text-sm font-medium">To:</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="border p-2 rounded-md text-gray-700"
          />
        </div>

        <select
          value={selectedSize}
          onChange={(e) => setSelectedSize(e.target.value)}
          className="border p-2 rounded-md text-gray-700"
        >
          <option value="">All Sizes</option>
          <option value="S">Small (S)</option>
          <option value="M">Medium (M)</option>
          <option value="L">Large (L)</option>
          <option value="XL">Extra Large (XL)</option>
        </select>
      </div>

      {filteredOrders.length > 0 ? (
        <div className="grid gap-6">
          {filteredOrders.map((order, orderIndex) => (
            <div key={orderIndex} className="p-4 border rounded-lg shadow-md bg-white">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <img className="w-5 h-3 md:w-8 md:h-8" src={assets.parcel_icon} alt="Order" />
                  <h4 className="font-semibold md:text-lg text-xs">Order #{order._id}</h4>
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

                      <div className="flex flex-col gap-2 mt-2">
                        {/* Cancel Reason */}
                        {item.cancelRequest && item.cancelReason && (
                          <div className="text-sm bg-red-50 border border-red-300 text-red-700 rounded-md p-2">
                            <p><span className="font-semibold">Cancel Reason:</span> {item.cancelReason}</p>
                          </div>
                        )}

                        {/* Return Reason */}
                        {item.returnRequest && item.returnReason && (
                          <div className="text-sm bg-blue-50 border border-blue-300 text-blue-700 rounded-md p-2">
                            <p><span className="font-semibold">Return Reason:</span> {item.returnReason}</p>
                          </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                          {order.status !== 'Shipped' && order.status !== 'Out for delivery' && order.status !== 'Delivered' &&
                            item.cancelRequest && !item.cancelApproved && (
                              <button
                                onClick={() => approveCancelRequest(order._id, item.productId)}
                                className="border px-4 py-2 text-sm font-medium rounded-sm bg-red-500 text-white"
                              >
                                Approve Cancel
                              </button>
                          )}
                          {order.status === 'Delivered' &&
                            item.returnRequest && !item.returnApproved && (
                              <button
                                onClick={() => approveReturnRequest(order._id, item.productId)}
                                className="border px-4 py-2 text-sm font-medium rounded-sm bg-blue-500 text-white"
                              >
                                Approve Return
                              </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 text-sm">
                <div className="flex flex-col sm:flex-row sm:justify-between">
                  <p><span className="font-semibold">Total Amount:</span> ₹{order.amount}</p>
                  <p><span className="font-semibold">Payment:</span> 
                    <span className={order.payment ? "text-green-500" : "text-red-500"}>
                      {order.payment ? 'Paid' : 'Pending'}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-2 text-sm text-gray-700">
                <p className="font-semibold">Shipping Address:</p>
                <p>{order.address.name}</p>
                <p>{order.address.street}, {order.address.city}</p>
                <p>{order.address.state}, {order.address.country} - {order.address.zipcode}</p>
                <p>Phone: {order.address.phone}</p>
              </div>

              <div className="mt-2">
                <select
                  onChange={(event) => statusHandler(event, order._id)}
                  value={order.status}
                  className="border px-2 py-1 rounded-md text-gray-700"
                >
                  <option value="Order Placed">Order Placed</option>
                  <option value="Packing">Packing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Out for delivery">Out for delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>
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

export default Orders;
