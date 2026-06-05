import { useContext, useState, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

// eslint-disable-next-line react/prop-types
const ProductItem = ({ id, image, name, price }) => {
    const { currency } = useContext(ShopContext); // ✅ Access `addToCart` function
    const [selectedColor, setSelectedColor] = useState(null);
    const [currentImage, setCurrentImage] = useState(null);
    const [intervalId, setIntervalId] = useState(null);

    useEffect(() => {
        if (!image || Object.keys(image).length === 0) {
            console.warn(`⚠️ No images found for product: ${name}`);
            return;
        }

        const firstColor = Object.keys(image)[0];
        setSelectedColor(firstColor);
        setCurrentImage(image[firstColor]?.[0] || "https://via.placeholder.com/150");
    }, [image, name]);

    const handleMouseEnter = () => {
        // eslint-disable-next-line react/prop-types
        if (!selectedColor || !image?.[selectedColor] || image[selectedColor].length <= 1) return;

        let index = 0;
        const newIntervalId = setInterval(() => {
            // eslint-disable-next-line react/prop-types
            index = (index + 1) % image[selectedColor].length;
            setCurrentImage(image[selectedColor][index]);
        }, 500);
        setIntervalId(newIntervalId);
    };

    const handleMouseLeave = () => {
        if (intervalId) {
            clearInterval(intervalId);
            setIntervalId(null);
        }
        setCurrentImage(image?.[selectedColor]?.[0] || "https://via.placeholder.com/150");
    };

    return (
        <div className="relative group">
            <Link className="text-gray-700 cursor-pointer block" to={`/product/${id}`}>
                {/* Image with hover effect */}
                <div 
                    className="overflow-hidden relative"
                    onMouseEnter={handleMouseEnter} 
                    onMouseLeave={handleMouseLeave}
                >
                    {currentImage ? (
                        <img 
                            className="w-full h-50 xl:h-80 hover:scale-110 transition ease-in-out duration-300 object-cover rounded-md" 
                            src={currentImage} 
                            alt={name}
                            onError={(e) => e.target.src = "https://via.placeholder.com/150"} 
                        />
                    ) : (
                        <div className="w-full h-60 bg-gray-200 flex items-center justify-center text-gray-500">
                            No Image
                        </div>
                    )}

                    
                </div>
            </Link>

            {/* Product Name & Price */}
            <p className="pt-3 pb-1 text-sm font">{name}</p>
            <p className="text-sm font-medium">{currency}{price}</p>
        </div>
    );
};

export default ProductItem;
