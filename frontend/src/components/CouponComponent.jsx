import { useContext, useState } from "react";
import { Tag } from "lucide-react"; // ✅ Using Tag icon
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";

const CouponComponent = () => {
  const { getCartAmount, allCoupons, applyCoupon, appliedCoupon, removeCoupon, currency , calculateDiscount} = useContext(ShopContext);
  const [couponCode, setCouponCode] = useState("");
  const [showModal, setShowModal] = useState(false);

  // ✅ Remove inactive coupons (`isActive: false`)
  const activeCoupons = allCoupons.filter((coupon) => coupon.isActive);
  const discountAmount = calculateDiscount(getCartAmount(), appliedCoupon);

  return (
    <div className="w-full mb-6">
    <div className="text-2xl">
        <Title text1={'ALL'} text2={'COUPONS'}/>
    </div>      
    <div className="flex justify-between gap-4">
        {/* ✅ Coupon Icon & Text */}
        <div className="flex items-center gap-2">
          <Tag className="w-5 h-5 text-gray-700" /> 
          <h2 className="text-md">Apply Coupons</h2>
        </div>

        {/* Apply Button */}
        <button
          onClick={() => setShowModal(true)}
          className="bg-[#f0e6d6] border w-40 border-[#e2cdae] py-1 rounded-md text-sm"
        >
          APPLY
        </button>
      </div>

      {appliedCoupon && (
        <div className="mt-3 p-2 bg-green-100 text-green-700 rounded-md flex justify-between items-center">
          <span>Applied: {appliedCoupon.code} - {currency}{discountAmount} Off</span>
          <button onClick={removeCoupon} className="text-red-500 text-sm font-medium">
            Remove
          </button>
        </div>
      )}

      {/* Coupon Modal */}
      {showModal && (
        <div className="fixed inset-0   bg-opacity-10 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-md shadow-lg w-200">
            <h2 className="text-lg font-semibold mb-3">Apply a Coupon</h2>

            {/* Coupon Input Field */}
            <input
              type="text"
              placeholder="Enter coupon code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              className="border p-2 rounded-md w-full"
            />
            <button
              onClick={() => {
                applyCoupon(couponCode);
                setShowModal(false);
              }}
              className="bg-[#f0e6d6] text-black px-4 py-2 rounded-md mt-2 w-full"
            >
              Apply
            </button>

            {/* List of Active Coupons (Eligible & Non-Eligible) */}
            <div className="mt-4">
              <h3 className="font-medium text-sm mb-2">Available Coupons:</h3>
              {activeCoupons.length > 0 ? (
                activeCoupons.map((coupon) => {
                  const isEligible = getCartAmount() >= coupon.minOrderValue;

                  return (
                    <div
                      key={coupon._id}
                      className={`p-3 rounded-md flex justify-between items-center ${
                        isEligible ? "bg-gray-100" : "bg-gray-300 opacity-60"
                      } mb-2`}
                    >
                      <div>
                        <p className="font-medium">{coupon.code}</p>
                        <p className="text-sm text-gray-600">
                          {coupon.discountValue}{coupon.discountType === "percentage" ? "%" : "₹"} Off (Min {currency}{coupon.minOrderValue})
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          if (isEligible) {
                            applyCoupon(coupon.code);
                            setShowModal(false);
                          }
                        }}
                        className={`px-3 py-1 rounded text-sm ${
                          isEligible ? "bg-[#e2cdae] text-black" : "bg-gray-400 cursor-not-allowed"
                        }`}
                        disabled={!isEligible}
                      >
                        {isEligible ? "Apply" : "Not Eligible"}
                      </button>
                    </div>
                  );
                })
              ) : (
                <p className="text-gray-500">No active coupons available</p>
              )}
            </div>

            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="text-gray-600 text-sm mt-3 w-full text-center"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CouponComponent;
