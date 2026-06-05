import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import axios from "axios";
import { assets } from "../assets/assets";
import { toast } from "react-toastify";

const Orders = () => {
  const { backendUrl, token, currency } = useContext(ShopContext);
  const [orderData, setOrderData] = useState([]);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState(""); // 'cancel' or 'return'
  const [selectedOrder, setSelectedOrder] = useState({ orderId: "", productId: "" });
  const [reason, setReason] = useState("");

  // ✅ Fetch Orders from Backend
  const loadOrderData = async () => {
    try {
      if (!token) return;

      const response = await axios.post(backendUrl + "/api/order/userorders", {}, { headers: { token } });

      if (response.data.success) {
        let allOrdersItem = [];
        response.data.orders.forEach((order) => {
          order.items.forEach((item) => {
            allOrdersItem.push({
              ...item,
              status: order.status,
              payment: order.payment,
              paymentMethod: order.paymentMethod,
              date: order.date,
              orderId: order._id,
              productId: item.productId,
            });
          });
        });
        setOrderData(allOrdersItem.reverse());
      }
    } catch (error) {
      console.error("Error loading orders:", error);
    }
  };

  // ✅ Submit Modal Action
  const handleSubmitAction = async () => {
    const { orderId, productId } = selectedOrder;
    if (!reason.trim()) {
      toast.error("Please provide a reason.");
      return;
    }

    try {
      const response = await axios.post(
        backendUrl + `/api/order/${modalType}`,
        { orderId, productId, reason },
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        loadOrderData();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(`❌ Error in ${modalType} request:`, error);
      toast.error(`Failed to ${modalType} item.`);
    } finally {
      setModalOpen(false);
      setReason("");
    }
  };

  useEffect(() => {
    loadOrderData();
  }, [token]);

  return (
    <div className="border-t pt-16">
      <div className="text-2xl">
        <Title text1={"MY"} text2={"ORDERS"} />
      </div>

      {orderData.length > 0 ? (
        <div>
          {orderData.map((item, index) => {
            const productImage = item.image || assets.placeholder_image;

            return (
              <div
                key={index}
                className="py-4 border-t border-b text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >
                <div className="flex items-start gap-6 text-sm">
                  <img className="w-16 sm:w-20 border rounded-md" src={productImage} alt={item.name} />

                  <div>
                    <p className="sm:text-base font-medium">{item.name}</p>
                    <div className="flex items-center gap-3 mt-2 text-base text-gray-700">
                      <p>{currency}{item.price}</p>
                      <p>Quantity: {item.quantity}</p>
                      <p>Size: {item.size}</p>
                    </div>
                    <p className="mt-1">Date: <span className="text-gray-400">{new Date(item.date).toDateString()}</span></p>
                    <p className="mt-1">Payment: <span className="text-gray-400">{item.paymentMethod}</span></p>
                  </div>
                </div>
                <div className="md:w-1/2 flex justify-between">
                  <div className="flex items-center gap-2">
                    <p className={`min-w-2 h-2 rounded-full ${
                      item.status === "Delivered" ? "bg-green-500" : "bg-yellow-500"
                    }`}></p>
                    <p className="text-sm md:text-base">{item.status || "Processing"}</p>
                  </div>
                  <div className="flex gap-2">
                    {item.cancelApproved ? (
                      <span className="text-green-500 font-medium">Cancel Approved</span>
                    ) : item.cancelRequest ? (
                      <span className="text-red-500 font-medium">Cancel Requested</span>
                    ) : (
                      item.status !== 'Shipped' && item.status !== 'Out for delivery' && item.status !== 'Delivered' && (
                        <button
                          onClick={() => {
                            setModalOpen(true);
                            setModalType('cancel');
                            setSelectedOrder({ orderId: item.orderId, productId: item.productId });
                          }}
                          className="border px-4 py-2 text-sm font-medium rounded-sm bg-red-500 text-white"
                        >
                          Cancel
                        </button>
                      )
                    )}

                    {item.returnApproved ? (
                      <span className="text-green-500 font-medium">Return Approved</span>
                    ) : item.returnRequest ? (
                      <span className="text-blue-500 font-medium">Return Requested</span>
                    ) : (
                      item.status === 'Delivered' && (
                        <button
                          onClick={() => {
                            setModalOpen(true);
                            setModalType('return');
                            setSelectedOrder({ orderId: item.orderId, productId: item.productId });
                          }}
                          className="border px-4 py-2 text-sm font-medium rounded-sm bg-blue-500 text-white"
                        >
                          Return
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-center text-gray-500 my-10">No orders placed yet.</p>
      )}

      {/* Modal for Reason Input */}
      {modalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white rounded-lg p-6 w-[90%] max-w-md">
            <h2 className="text-lg font-semibold mb-4 capitalize">{modalType} Reason</h2>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full border p-2 rounded-md h-24"
              placeholder={`Why do you want to ${modalType} this item?`}
            />
            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={() => {
                  setModalOpen(false);
                  setReason("");
                }}
                className="px-4 py-2 border rounded-md text-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitAction}
                className="px-4 py-2 bg-blue-600 text-white rounded-md"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
