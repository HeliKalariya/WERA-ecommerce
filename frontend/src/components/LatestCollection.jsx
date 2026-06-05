import { ShopContext } from "../context/ShopContext";
import { useContext, useEffect, useState } from "react";
import ProductItem from "./ProductItem";
import Title from "./Title";

const LatestCollection = () => {
    const [latestProducts, setLatestProducts] = useState([]);
    const { products } = useContext(ShopContext);

    useEffect(() => {
        if (products.length > 0) {
            // ✅ Sort products by date & take the latest 10
            const sortedProducts = [...products].sort((a, b) => b.date - a.date);
            setLatestProducts(sortedProducts.slice(0, 10));
        }
    }, [products]);

    return (
        <div className="py-20 bg-[#ebebeb] relative z-10">
            <div className="text-center py-8 text-3xl">
                <Title text1={"LATEST"} text2={"COLLECTIONS"} />
                <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
                    Discover the latest trends with our newest collection of stylish and comfortable outfits.
                </p>
            </div>
            {/* Rendering products */}
            {latestProducts.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6 ">
                    {latestProducts.map((item, index) => (
                        <ProductItem 
                            key={index} 
                            id={item._id} 
                            image={item.images} // ✅ Fixed: Pass `images` instead of `image`
                            name={item.name} 
                            price={item.price} 
                        />
                    ))}
                </div>
            ) : (
                <div className="text-center text-gray-500 text-lg py-10">No new collections available.</div>
            )}
        </div>
    );
};

export default LatestCollection;
