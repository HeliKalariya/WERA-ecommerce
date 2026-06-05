import axios from "axios";
import { useEffect, useState } from "react";
import { backendUrl } from "../App";
import { toast } from "react-toastify";
import { FilePenLine, X, CheckCircle, XCircle } from "lucide-react"; // Updated icons


const Coupon = ({ token }) => {
  const [coupons, setCoupons] = useState([]);
  const [newCoupon, setNewCoupon] = useState({
    code: "",
    discountType: "percentage",
    discountValue: "",
    minOrderValue: "",
    expiresAt: "",
    isActive: true,
  });
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch all coupons
  const fetchCoupons = async () => {
    try {
      if (!token) {
        toast.error("Authorization token is missing.");
        return;
      }

      const response = await axios.get(`${backendUrl}/api/coupons/all`, {
        headers: { token, "Content-Type": "application/json" },
      });

      if (response.data.success) {
        setCoupons(response.data.coupons);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(`Failed to fetch coupons: ${error.response?.data?.message || "Unknown error"}`);
    }
  };

  // Create or Update a coupon
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const requestData = {
        code: newCoupon.code,
        discountType: newCoupon.discountType,
        discountValue: Number(newCoupon.discountValue),
        minOrderValue: Number(newCoupon.minOrderValue),
        expiresAt: newCoupon.expiresAt,
        isActive: newCoupon.isActive,
      };

      let response;
      if (editingCoupon) {
        response = await axios.put(`${backendUrl}/api/coupons/update/${editingCoupon._id}`, requestData, {
          headers: { token },
        });
      } else {
        response = await axios.post(`${backendUrl}/api/coupons/create`, requestData, {
          headers: { token },
        });
      }

      if (response.data.success) {
        toast.success(response.data.message);
        fetchCoupons();
        closeModal();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("Failed to save coupon.");
    }
  };

  // Delete a coupon
  const removeCoupon = async (id) => {
    try {
      const response = await axios.delete(`${backendUrl}/api/coupons/delete/${id}`, {
        headers: { token },
      });

      if (response.data.success) {
        toast.success(response.data.message);
        fetchCoupons();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("Failed to remove coupon.");
    }
  };

  // Open modal for editing
  const handleEdit = (coupon) => {
    setNewCoupon({
      code: coupon.code,
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
      minOrderValue: coupon.minOrderValue,
      expiresAt: coupon.expiresAt.split("T")[0],
      isActive: coupon.isActive,
    });
    setEditingCoupon(coupon);
    setIsModalOpen(true);
  };

  // Open modal for new coupon
  const openCreateModal = () => {
    setNewCoupon({
      code: "",
      discountType: "percentage",
      discountValue: "",
      minOrderValue: "",
      expiresAt: "",
      isActive: true,
    });
    setEditingCoupon(null);
    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCoupon(null);
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-4">
        <p className="font-semibold text-lg">All Coupons List</p>
        <button onClick={openCreateModal} className="px-4 py-2 bg-blue-600 text-white rounded">
          + Create Coupon
        </button>
      </div>

      {/* Coupon Table */}
      <div className="flex flex-col gap-2">
        <div className="hidden md:grid grid-cols-[2fr_2fr_1fr_1fr_1fr_1fr_1fr_1fr] items-center gap-4 py-2 px-3 bg-gray-100 text-sm font-semibold">
          <b className="ml-4">Code</b>
          <b>Type</b>
          <b>Value</b>
          <b>Min Order</b>
          <b>Expires</b>
          <b>Active</b>
          <b>Created At</b>
          <b className="text-center">Actions</b>
        </div>

        {coupons.length > 0 ? (
          coupons.map((coupon) => (
            <div className="grid grid-cols-[2fr_2fr_1fr_1fr_1fr_1fr_1fr_1fr] items-center gap-4 py-3 px-3 border border-gray-300 text-sm" key={coupon._id}>
              <p className="ml-4 font-bold">{coupon.code}</p>
              <p className="capitalize">{coupon.discountType}</p>
              <p>{coupon.discountValue}{coupon.discountType === "percentage" ? "%" : "₹"}</p>
              <p>₹{coupon.minOrderValue}</p>
              <p>{new Date(coupon.expiresAt).toLocaleDateString()}</p>
              <div className="flex justify-center">
                {coupon.isActive ? (
                  <CheckCircle size={20} className="text-green-500" />
                ) : (
                  <XCircle size={20} className="text-red-500" />
                )}
              </div>              <p>{new Date(coupon.createdAt).toLocaleDateString()}</p>
              <div className="flex gap-3">
                <button onClick={() => handleEdit(coupon)} className="text-blue-500 hover:text-blue-700 transition">
                  <FilePenLine size={20} />
                </button>
                <button onClick={() => removeCoupon(coupon._id)} className="text-red-500 hover:text-red-700 transition">
                  <X size={20} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">No coupons found.</p>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h2 className="text-lg font-semibold mb-4">{editingCoupon ? "Edit Coupon" : "Create Coupon"}</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-2">
              <input type="text" placeholder="Coupon Code" value={newCoupon.code} onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value })} required className="p-2 border rounded" />
              <select value={newCoupon.discountType} onChange={(e) => setNewCoupon({ ...newCoupon, discountType: e.target.value })} className="p-2 border rounded">
                <option value="percentage">Percentage</option>
                <option value="fixed">Fixed Amount</option>
              </select>
              
              <input type="number" placeholder="Discount Value" value={newCoupon.discountValue} onChange={(e) => setNewCoupon({ ...newCoupon, discountValue: e.target.value })} required className="p-2 border rounded" />
              <input type="number" placeholder="Min Order Value" value={newCoupon.minOrderValue} onChange={(e) => setNewCoupon({ ...newCoupon, minOrderValue: e.target.value })} required className="p-2 border rounded" />
              <input type="date" value={newCoupon.expiresAt} onChange={(e) => setNewCoupon({ ...newCoupon, expiresAt: e.target.value })} required className="p-2 border rounded" />
              <label className="flex items-center gap-2 cursor-pointer">
  <input 
    type="checkbox" 
    checked={newCoupon.isActive} 
    onChange={(e) => setNewCoupon({ ...newCoupon, isActive: e.target.checked })} 
    className="form-checkbox h-5 w-5 text-blue-600"
  />
  <span className="text-gray-700">Active</span>
</label>
              <div className="flex justify-between">
                <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">Save</button>
                <button type="button" onClick={closeModal} className="px-4 py-2 bg-red-500 text-white rounded">Cancel</button>
              </div>
              
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Coupon;
