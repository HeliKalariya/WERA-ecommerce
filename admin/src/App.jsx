import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { Routes, Route } from "react-router-dom";
import Add from "./pages/Add";
import List from "./pages/List";
import OrdersPage from "./pages/Orders";
import ShippedOrders from "./pages/ShippedOrders";
import DeliveredOrders from "./pages/DeliveredOrders";
import ApprovedCancelOrders from "./pages/ApprovedCancelOrders";
import ApprovedReturnOrders from "./pages/ApprovedReturnOrders";
import { useEffect, useState } from "react";
import Login from "./components/Login";
import { ToastContainer } from "react-toastify";
import Coupon from "./pages/Coupon";

export const backendUrl = import.meta.env.VITE_BACKEND_URL;
export const currency = "₹";

const App = () => {
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    }
  }, [token]);

  return (
    <div className="bg-gray-50 min-h-screen">
      <ToastContainer />
      {token ? (
        <>
          <Navbar setToken={setToken} />
          <hr />
          <div className="flex w-full bg-[#ebebeb]">
            <Sidebar />
            <div className="w-[70%] mx-auto ml-[max(5vw,25px)] my-8 text-gray-600 text-base">
              <Routes>
                <Route path="/add" element={<Add token={token} />} />
                <Route path="/list" element={<List token={token} />} />
                <Route path="/orders" element={<OrdersPage token={token} />} />
                <Route path="/orders/shipped" element={<ShippedOrders token={token} />} />
                <Route path="/orders/delivered" element={<DeliveredOrders token={token} />} />
                 <Route path="/orders/canceled" element={<ApprovedCancelOrders token={token} />} />
                <Route path="/orders/returned" element={<ApprovedReturnOrders token={token} />} />   
                <Route path="/coupons" element={<Coupon token={token} />} />
              </Routes>
            </div>
          </div>
        </>
      ) : (
        <Login setToken={setToken} />
      )}
    </div>
  );
};

export default App;
