import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";
import CouponComponent from "../components/CouponComponent";  // ✅ Import CouponComponent
import Title from "../components/Title";
import { ShopContext } from "../context/ShopContext";
import { useContext, useEffect, useState } from "react";

const Cart = () => {
  const { products, currency, cartItems, updateQuantity, navigate } = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);

  useEffect(() => {
    if (products.length === 0 || Object.keys(cartItems).length === 0) {
      setCartData([]);
      return;
    }

    const tempData = [];
    for (const itemId in cartItems) {
      const product = products.find((product) => product._id === itemId);
      if (!product) continue;

      for (const size in cartItems[itemId]) {
        for (const color in cartItems[itemId][size]) {
          const quantity = cartItems[itemId][size][color];

          if (quantity > 0) {
            tempData.push({
              _id: itemId,
              size,
              color,
              quantity,
            });
          }
        }
      }
    }
    setCartData(tempData);
  }, [cartItems, products]);

  const getProductImage = (product, selectedColor) => {
    if (!product || !product.images) return assets.placeholder_image;
    if (selectedColor && product.images[selectedColor]) {
      return product.images[selectedColor][0];
    }
    const availableColors = Object.keys(product.images);
    return availableColors.length > 0 ? product.images[availableColors[0]][0] : assets.placeholder_image;
  };

  return (
    <div className="border-t pt-14">
      <div className="text-2xl mb-3">
        <Title text1="YOUR" text2="CART" />
      </div>
    
      {/* ✅ Add CouponComponent at the Top */}
      <div className="flex flex-col sm:flex-row justify-end ">
      <div className="w-full sm:w-[450px]">
      <CouponComponent />
      </div>
      </div>

      {cartData.length > 0 ? (
        <div>
          {cartData.map((item, index) => {
            const productData = products.find((product) => product._id === item._id);
            if (!productData) return null;
            const productImage = getProductImage(productData, item.color);

            return (
              <div
                key={index}
                className="py-4 border-t border-b text-gray-700 grid grid-cols-1 sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4"
              >
                <div className="flex items-start gap-6">
                  <img className="w-16 sm:w-20 border rounded-md" src={productImage} alt={productData.name} />
                  <div>
                    <p className="text-xs sm:text-lg font-medium">{productData.name}</p>
                    <div className="flex items-center gap-5 mt-2">
                      <p>{currency}{productData.price}</p>
                      <p className="px-2 sm:px-3 sm:py-1 border bg-slate-50">{item.size}</p>
                    </div>
                  </div>
                </div>
                <input
                  onChange={(e) => {
                    const newQuantity = Number(e.target.value);
                    if (newQuantity > 0) {
                      updateQuantity(item._id, item.size, item.color, newQuantity);
                    }
                  }}
                  className="border max-w-10 sm:max-w-20 px-1 py-1 text-center"
                  type="number"
                  min={1}
                  defaultValue={item.quantity}
                />
                <img
                  onClick={() => updateQuantity(item._id, item.size, item.color, 0)}
                  className="w-4 mr-4 sm:w-5 cursor-pointer"
                  src={assets.bin_icon}
                  alt="Remove"
                />
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-center text-gray-500 my-10">Your cart is empty</p>
      )}

      <div className="flex flex-col sm:flex-row justify-end my-20">
        {/* ✅ Cart Total Section (Right) */}
        <div className="w-full sm:w-[450px]">
          <CartTotal />
          <div className="w-full text-end">
            <button
              onClick={() => navigate('/place-order')}
              className="bg-black text-white text-sm my-8 px-8 py-3"
            >
              PROCEED TO CHECKOUT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
