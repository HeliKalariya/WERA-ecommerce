import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from './Title';

const CartTotal = () => {
  const { 
    currency, 
    delivery_fee, 
    getCartAmount, 
    appliedCoupon, 
    calculateDiscount
  } = useContext(ShopContext);

  // const calculateDiscount = () => {
  //   if (!appliedCoupon) return 0;
    
  //   if (appliedCoupon.discountType === "percentage") {
  //     return (getCartAmount() * appliedCoupon.discountValue) / 100;
  //   } else {
  //     return appliedCoupon.discountValue;
  //   }
  // };

  const subtotal = getCartAmount();
  const shipping = subtotal === 0 ? 0 : delivery_fee;
  const discountAmount = calculateDiscount(subtotal, appliedCoupon);
  const total = subtotal + shipping - discountAmount;

  return (
    <div className="w-full">
      <div className="text-2xl">
        <Title text1={'CART'} text2={'TOTALS'}/>
      </div>
      
      <div className="flex flex-col gap-2 mt-2 text-sm">
        <div className="flex justify-between">
          <p>Subtotal</p>
          <p>{currency} {subtotal.toFixed(2)}</p>
        </div>
        <hr />

        <div className="flex justify-between">
          <p>Shipping Fee</p>
          <p>{currency} {shipping.toFixed(2)}</p>
        </div>
        <hr />

        {/* Discount Field - Shows only when coupon is applied */}
        {appliedCoupon && (
          <>
            <div className="flex justify-between">
              <p>Discount ({appliedCoupon.code})</p>
              <p className="text-green-600">-{currency} {discountAmount.toFixed(2)}</p>
            </div>
            <hr />
          </>
        )}

        <div className="flex justify-between">
          <b>Total</b>
          <b>{currency} {total.toFixed(2)}</b>
        </div>
      </div>
    </div>
  );
};

export default CartTotal;