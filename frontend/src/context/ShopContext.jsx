import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from 'axios'

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
    const currency = '₹';
    const delivery_fee = 10;
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const [search, setSearch] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [cartItems, setCartItems] = useState(() => {
        try {
            const savedCart = localStorage.getItem("cartItems");
            return savedCart ? JSON.parse(savedCart) : {}; // ✅ Load from localStorage
        } catch (error) {
            console.error("Error parsing cart from localStorage:", error);
            return {};
        }
    });
    
    const [products, setProducts] = useState([]);
    const [token,setToken] = useState("")
    const navigate = useNavigate();
    const [discount, setDiscount] = useState(0);
    const [appliedCoupon, setAppliedCoupon] = useState(null);
    const [allCoupons,  setAllCoupons] = useState([]); // ✅ Store available coupons


    // ✅ Fetch Active Coupons (No Authentication Needed)
    const fetchAllCoupons = async () => {
        try {
            const response = await axios.get(`${backendUrl}/api/coupons/all`); // ✅ No token required
            if (response.data.success) {
                setAllCoupons(response.data.coupons);
            }
        } catch (error) {
            console.error("❌ Fetch All Coupons Error:", error);
            toast.error("Failed to fetch all coupons");
        }
    };
    
    // Fetch coupons when the component mounts
    useEffect(() => {
        fetchAllCoupons();
    }, []);
    

       // ✅ Apply Coupon
       const applyCoupon = async (couponCode) => {
        try {
            const totalAmount = getCartAmount();
            const response = await axios.post(`${backendUrl}/api/coupons/validate`, { code: couponCode, totalAmount }, { headers: { token } });

            if (response.data.success) {
                setDiscount(response.data.discount);
                setAppliedCoupon(response.data.coupon);
                toast.success("Coupon applied successfully");
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.error("Apply Coupon Error:", error);
            toast.error(error.response?.data?.message || "Failed to apply coupon");
        }
    };

    // ✅ Remove Coupon
    const removeCoupon = () => {
        setDiscount(0);
        setAppliedCoupon(null);
        toast.success("Coupon removed successfully");
    };



    const addToCart = async (itemId, size, color) => {
        if (!size) {
            toast.error('Select Product Size');
            return;
        }
        if (!color) {
            toast.error('Select Product Color');
            return;
        }
    
        let cartData = { ...cartItems };
    
        if (!cartData[itemId]) cartData[itemId] = {};
        if (!cartData[itemId][size]) cartData[itemId][size] = {};
        if (!cartData[itemId][size][color]) cartData[itemId][size][color] = 0;
    
        cartData[itemId][size][color] += 1;
    
        setCartItems(cartData);
        localStorage.setItem("cartItems", JSON.stringify(cartData)); // ✅ Ensure color is saved
    
        if (token) {
            try {
                await axios.post(`${backendUrl}/api/cart/add`, { itemId, size, color }, { headers: { token } });
            } catch (error) {
                console.log(error);
                toast.error(error.message);
            }
        }
    };
    

    // ✅ Get total item count in the cart
    const getCartCount = () => {
        let totalCount = 0;
        for (const itemId in cartItems) {
            for (const size in cartItems[itemId]) {
                for (const color in cartItems[itemId][size]) {
                    totalCount += cartItems[itemId][size][color];
                }
            }
        }
        return totalCount;
    };

    // ✅ Update quantity in the cart
    const updateQuantity = async (itemId, size, color, quantity) => {
        let cartData = { ...cartItems };
    
        if (cartData[itemId]?.[size]?.[color] !== undefined) {
            if (quantity > 0) {
                cartData[itemId][size][color] = quantity; // ✅ Update only the selected color
            } else {
                delete cartData[itemId][size][color]; // ✅ Remove only this color
    
                if (Object.keys(cartData[itemId][size]).length === 0) delete cartData[itemId][size];
                if (Object.keys(cartData[itemId]).length === 0) delete cartData[itemId];
            }
        }
    
        setCartItems({ ...cartData }); // ✅ Ensure state updates correctly
        localStorage.setItem("cartItems", JSON.stringify(cartData)); // ✅ Sync with localStorage
    
        if (token) {
            try {
                await axios.post(`${backendUrl}/api/cart/update`, { itemId, size, color, quantity }, { headers: { token } });
            } catch (error) {
                console.log(error);
                toast.error(error.message);
            }
        }
    };
        

    // ✅ Get total cart amount
    const getCartAmount = () => {
        let totalAmount = 0;
        for (const itemId in cartItems) {
            const product = products.find((p) => p._id === itemId);
            if (!product) continue;
    
            for (const size in cartItems[itemId]) {
                for (const color in cartItems[itemId][size]) {
                    totalAmount += product.price * cartItems[itemId][size][color];
                }
            }
        }
        return totalAmount - discount; // Deduct discount from total
    };
    

    const getProductsData = async () => {
        if (!backendUrl) {
            console.error("❌ Backend URL is missing");
            return;
        }

        try {
            console.log("🔵 Fetching products from:", `${backendUrl}/api/product/list`);
            const response = await axios.get(`${backendUrl}/api/product/list`);

            if (response.data.success) {
                console.log("✅ Products loaded:", response.data.products);
                setProducts(response.data.products);
            } else {
                console.warn("⚠️ No products found:", response.data.message);
                toast.error(response.data.message);
            }
        } catch (error) {
            console.error("❌ Error fetching products:", error);
            toast.error("Failed to load products: " + error.message);
        }
    }
    const getUserCart = async (token) => {
        if (!token) return;
    
        try {
            const response = await axios.post(`${backendUrl}/api/cart/get`, {}, { headers: { token } });
    
            if (response.data.success) {
                
                let fetchedCart = response.data.cartData || {};
                let fixedCart = {};
    
                // ✅ Fetch previous cart from localStorage to ensure correct colors are kept
                const previousCart = JSON.parse(localStorage.getItem("cartItems")) || {};
    
                Object.entries(fetchedCart).forEach(([itemId, sizes]) => {
                    if (!fixedCart[itemId]) fixedCart[itemId] = {};
    
                    Object.entries(sizes).forEach(([size, colorsOrQuantity]) => {
                        if (!fixedCart[itemId][size]) fixedCart[itemId][size] = {};
    
                        if (typeof colorsOrQuantity === 'object') {
                            // ✅ Store all colors separately for the same size
                            Object.entries(colorsOrQuantity).forEach(([color, quantity]) => {
                                if (color && color !== "unknown") {
                                    fixedCart[itemId][size][color] = quantity;
                                }
                            });
                        } else {
                            // ❌ Fix incorrect structure: Find the actual selected color from localStorage
                            console.warn(`⚠️ Missing color for item ${itemId} (size: ${size}), checking previous cart data.`);
    
                            const previousColors = Object.keys(previousCart[itemId]?.[size] || {}).filter(color => color !== "unknown");
    
                            if (previousColors.length > 0) {
                                // ✅ Keep all previously selected colors separately
                                previousColors.forEach(prevColor => {
                                    fixedCart[itemId][size][prevColor] = colorsOrQuantity;
                                });
                            } else {
                                // ❌ Last resort: Try to find matching colors from product data
                                const product = products.find(p => p._id === itemId);
                                const availableColors = product?.colors || []; // Use available colors from the product
                                
    
                                fixedCart[itemId][size][availableColors] = colorsOrQuantity;
                            }
                        }
                    });
                });
    
                console.log("✅ Fixed Cart Data:", fixedCart);
                setCartItems(fixedCart);
                localStorage.setItem("cartItems", JSON.stringify(fixedCart)); // 🔹 Ensure localStorage is updated properly
            } else {
                console.warn("⚠️ No cart data found:", response.data.message);
            }
        } catch (error) {
            console.error("❌ Error fetching cart:", error);
            toast.error("Failed to load cart: " + error.message);
        }
    };

    // In your ShopContext provider:
const calculateDiscount = (cartAmount, coupon) => {
    if (!coupon) return 0;
    
    if (coupon.discountType === "percentage") {
      return (cartAmount * coupon.discountValue) / 100;
    }
    return coupon.discountValue;
  };
  
  // Make this function available in the context value
    
    
    
    
    useEffect(() => {
        getProductsData();
    }, []);
    
    useEffect(() => {
        if (!token && localStorage.getItem("token")) {
            const storedToken = localStorage.getItem("token");
            setToken(storedToken);
        }
    }, []);
    
    useEffect(() => {
        if (token) {
            getUserCart(token); // ✅ Ensure cart is fetched as soon as token is available
        }
    }, [token]); // ✅ This ensures getUserCart runs when token is updated
    
    
    
    

    const value = {
        products, currency, delivery_fee,
        search, setSearch, showSearch, setShowSearch,
        cartItems, addToCart,setCartItems,
        getCartCount, updateQuantity,
        getCartAmount, navigate,
        backendUrl,setToken,token,
        applyCoupon, removeCoupon, discount, appliedCoupon,
        allCoupons,fetchAllCoupons,
        calculateDiscount
    };

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;
