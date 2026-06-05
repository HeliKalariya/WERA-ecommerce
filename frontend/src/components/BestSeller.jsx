import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItem from "./ProductItem";

const BestSeller = () => {
    const { products } = useContext(ShopContext);
    const [bestSeller, setBestSeller] = useState([]);

    useEffect(() => {
        if (products.length > 0) {
            const bestProduct = products
                .filter((item) => item.bestseller) // ✅ Filter bestsellers
                .sort((a, b) => b.date - a.date)  // ✅ Sort by latest first
                .slice(0, 5); // ✅ Take only top 5 bestsellers
            setBestSeller(bestProduct);
        }
    }, [products]);

    return (
        <div className="py-10 relative z-10 bg-[#ebebeb]">
            <div className="text-center text-3xl py-8">
                <Title text1={"BEST"} text2={"SELLERS"} />
                <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
                    Discover our top-selling products, loved by customers worldwide.
                </p>
            </div>

            {bestSeller.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
                    {bestSeller.map((item, index) => (
                        <ProductItem 
                            key={index} 
                            id={item._id} 
                            image={item.images}  // ✅ Fixed: Pass `images` instead of `image`
                            name={item.name} 
                            price={item.price} 
                        />
                    ))}
                </div>
            ) : (
                <div className="text-center text-gray-500 text-lg py-10">
                    No Best Sellers Available.
                </div>
            )}
        </div>
    );
};

export default BestSeller;
