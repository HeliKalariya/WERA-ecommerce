import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import RelatedProducts from "../components/RelatedProducts";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(null);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedImage, setSelectedImage] = useState("");
  const [size, setSize] = useState("");
  const [isSizeChartOpen, setIsSizeChartOpen] = useState(false);

  useEffect(() => {
    const product = products.find((item) => item._id === productId);
    if (product) {
      setProductData(product);
      if (product.images && typeof product.images === "object") {
        const colorKeys = Object.keys(product.images);
        if (colorKeys.length > 0) {
          const defaultColor = colorKeys[0];
          setSelectedColor(defaultColor);
          const defaultImages = product.images[defaultColor];
          if (Array.isArray(defaultImages) && defaultImages.length > 0) {
            setSelectedImage(defaultImages[0]);
          }
        }
      }
    } else {
      console.warn("⚠️ Product not found in context:", productId);
    }
  }, [productId, products]);

  const handleAddToCart = () => {
    if (!size) {
      toast.error("Please select a size!", { position: "top-right" });
      return;
    }
    addToCart(productData._id, size, selectedColor);
    toast.success("Added to cart successfully!", { position: "top-right" });
  };

  if (!productData) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  return (
    <div className="border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100">
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full">
            {productData.images[selectedColor]?.map((img, index) => (
              <img
                key={index}
                src={img}
                onClick={() => setSelectedImage(img)}
                className="w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer border rounded-md"
                alt="Product"
              />
            ))}
          </div>
          <div className="w-full sm:w-[80%]">
            <img className="w-full h-auto border rounded-md" src={selectedImage} alt="Selected Product" />
          </div>
        </div>

        <div className="flex-1">
          <h1 className="font-medium text-2xl mt-2">{productData.name}</h1>
          <div className="flex items-center gap-1 mt-2">
            {[...Array(4)].map((_, index) => (
              <img key={index} src={assets.star_icon} alt="star" className="w-3.5" />
            ))}
            <img src={assets.star_dull_icon} alt="star" className="w-3.5" />
            <p className="pl-2">(122)</p>
          </div>
          <p className="mt-5 text-3xl font-medium">
            {currency} {productData.price}
          </p>
          <p className="mt-5 text-gray-500 w-4/5">{productData.description}</p>

          <div className="flex flex-col gap-4 my-8">
            <p>Select Color</p>
            <div className="flex gap-2">
              {Object.keys(productData.images).map((color) => (
                <button
                  key={color}
                  onClick={() => {
                    setSelectedColor(color);
                    setSelectedImage(productData.images[color][0]);
                  }}
                  className={`w-8 h-8 rounded-full border-2 ${color === selectedColor ? "border-black" : "border-gray-300"}`}
                  style={{ backgroundColor: color }}
                ></button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 my-8">
            <p>Select Size</p>
            <div className="flex gap-2">
              {productData.sizes.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSize(item)}
                  className={`border border-gray-300 py-2 px-4 bg-gray-100 ${item === size ? "border-orange-500" : ""}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button onClick={() => setIsSizeChartOpen(true)} className="bg-gray-200 text-sm text-black px-6 py-3 mt-4">
            View Size Chart
          </button>

          <button onClick={handleAddToCart} className="bg-black text-white px-8 py-3 text-sm active:bg-gray-700 mt-4">
            ADD TO CART
          </button>

          <hr className="mt-8 sm:w-4/5" />

          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% Original product.</p>
            <p>Cash on delivery is available on this product.</p>
            <p>Easy return and exchange policy within 7 days.</p>
          </div>
        </div>
      </div>

      <div className="mt-20">
        <div className="flex">
          <b className="border border-gray-400 px-5 py-3 text-sm">Description</b>
          <p className="border border-gray-400 px-5 py-3 text-sm">Reviews (122)</p>
        </div>
        <div className="flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500">
          <p>Crafted from high-quality fabrics, our products offer the perfect blend of comfort, durability, and style.</p>
          <p>Designed with attention to detail, they ensure a flawless fit for every occasion.</p>
        </div>
      </div>

      <RelatedProducts category={productData.category} subCategory={productData.subCategory} />

      {isSizeChartOpen && (
        <div className="fixed inset-0 bg-[#e2cdae] bg-opacity-50 flex justify-center z-20 items-center">
          <div className="bg-white p-6 rounded-lg w-4/5 sm:w-1/3">
            <h2 className="text-lg font-semibold mb-4">Size Chart</h2>
            <p className="text-sm text-gray-600">Check the size guide below:</p>
            <table className="mt-4 w-full text-sm text-gray-700 border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="py-2 px-4 text-left">Size</th>
                  <th className="py-2 px-4 text-left">Bust(in)</th>
                  <th className="py-2 px-4 text-left">Waist(in)</th>
                </tr>
              </thead>
              <tbody>
          <tr className="border-b">
            <td className="py-2 px-4">M</td>
            <td className="py-2 px-4">34-36</td>
            <td className="py-2 px-4">28-30</td>
          </tr>
          <tr className="border-b">
            <td className="py-2 px-4">L</td>
            <td className="py-2 px-4">37-39</td>
            <td className="py-2 px-4">31-33</td>
          </tr>
          <tr className="border-b">
            <td className="py-2 px-4">XL</td>
            <td className="py-2 px-4">40-42</td>
            <td className="py-2 px-4">34-36</td>
          </tr>
          <tr>
            <td className="py-2 px-4">XXL</td>
            <td className="py-2 px-4">43-45</td>
            <td className="py-2 px-4">37-39</td>
          </tr>
        </tbody>
            </table>
            <button onClick={() => setIsSizeChartOpen(false)} className="mt-5 bg-black text-white px-6 py-2 text-sm">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Product;
