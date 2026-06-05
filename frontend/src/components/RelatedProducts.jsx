import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItem from "./ProductItem";

// eslint-disable-next-line react/prop-types
const RelatedProducts = ({ productId, category, subCategory }) => {
    const { products } = useContext(ShopContext);
    const [related, setRelated] = useState([]);

    useEffect(() => {
        if (products.length > 0) {
            let productsCopy = products
                .filter((item) => item.category === category) // ✅ Filter by category
                .filter((item) => item.subCategory === subCategory) // ✅ Filter by subCategory
                .filter((item) => item._id !== productId) // 🚀 **Exclude the current product**
                .slice(0, 5); // Take only top 5

            setRelated(productsCopy);
        }
    }, [products, category, subCategory, productId]); // ✅ **Effect re-runs when product changes**

    return (
        <div className="my-24">
            <div className="text-center text-3xl py-2">
                <Title text1={"RELATED"} text2={"PRODUCTS"} />
            </div>

            {related.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
                    {related.map((item, index) => (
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
                    No Related Products Available.
                </div>
            )}
        </div>
    );
};

export default RelatedProducts;
