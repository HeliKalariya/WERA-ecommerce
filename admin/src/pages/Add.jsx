import { useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

const subCategories = ["Shirts", "Dresses", "Kurtas", "Sweatshirt","Salwar Suits", "Sarees", "Sportswear", "T-Shirts", "Trousers", "Jeans","cargo" ,"Suits & Blazers", "Sweaters,Jackets & Coats"];


// eslint-disable-next-line react/prop-types
const Add = ({ token }) => {
    const [colors, setColors] = useState({});
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("Men");
    const [subCategory, setSubCategory] = useState(subCategories[0]);
    const [bestseller, setBestseller] = useState(false);
    const [sizes, setSizes] = useState([]);



    const handleFileChange = (e, color) => {
        const files = Array.from(e.target.files);
        if (files.length + (colors[color]?.length || 0) > 4) {
            toast.error("Maximum 4 images per color allowed");
            return;
        }
        setColors((prev) => ({
            ...prev,
            [color]: [...(prev[color] || []), ...files]
        }));
    };

    const onSubmitHandler = async (e) => {
      e.preventDefault();
      try {
          const formData = new FormData();
  
          formData.append("name", name);
          formData.append("description", description);
          formData.append("price", price);
          formData.append("category", category);
          formData.append("subCategory", subCategory);
          formData.append("bestseller", bestseller);
          formData.append("sizes", JSON.stringify(sizes));
          formData.append("colors", JSON.stringify(Object.keys(colors))); // Send color names as an array
  
          // Append images for each color
          Object.keys(colors).forEach((color) => {
              colors[color].forEach((file) => {
                  formData.append(color, file);
              });
          });
  
          console.log("🟡 FormData Before Sending:");
          for (let pair of formData.entries()) {
              console.log(pair[0], pair[1]);
          }
  
          const response = await axios.post(`${backendUrl}/api/product/add`, formData, {
              headers: { "Content-Type": "multipart/form-data", token }
          });
  
          if (response.data.success) {
              toast.success(response.data.message);
              setName("");
              setDescription("");
              setPrice("");
              setColors({});
          } else {
              toast.error(response.data.message);
          }
      } catch (error) {
          console.error("❌ Error uploading product:", error);
          toast.error(error.message);
      }
  };
  
  

    return (
        <form onSubmit={onSubmitHandler} className="flex flex-col w-full items-start gap-3">
            <div>
                <p className="mb-2">Add Color Variants</p>
                {Object.keys(colors).map((color) => (
                    <div key={color}>
                        <p>{color}</p>
                        <input type="file" multiple onChange={(e) => handleFileChange(e, color)} />
                    </div>
                ))}
                <button type="button" onClick={() => {
                    const newColor = prompt("Enter color name:");
                    if (newColor) {
                        setColors((prev) => ({ ...prev, [newColor]: [] }));
                    }
                }}>Add Color</button>
            </div>

            {/* Product Details */}
            <div className="w-full">
                <p className="mb-2">Product Name</p>
                <input
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    className="w-full max-w-[500px] px-3 py-2"
                    type="text"
                    placeholder="Type here"
                    required
                />
            </div>
            <div className="w-full">
                <p className="mb-2">Product Description</p>
                <textarea
                    onChange={(e) => setDescription(e.target.value)}
                    value={description}
                    className="w-full max-w-[500px] px-3 py-2"
                    placeholder="Write content here"
                    required
                />
            </div>

            <div className="flex flex-col sm:flex-row gap-2 w-full sm:gap-8">
                <div>
                    <p className="mb-2">Product Category</p>
                    <select onChange={(e) => setCategory(e.target.value)} className="w-full px-3 py-2">
                        <option value="Men">Men</option>
                        <option value="Women">Women</option>
                        <option value="Kids">Kids</option>
                    </select>
                </div>
                <div>
                <p className="mb-2">Sub Category</p>
                    <select onChange={(e) => setSubCategory(e.target.value)} className="w-full px-3 py-2">
                        {subCategories.map(subCat => (
                            <option key={subCat} value={subCat}>{subCat}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <p className="mb-2">Product Price</p>
                    <input
                        onChange={(e) => setPrice(e.target.value)}
                        value={price}
                        className="w-full px-3 py-2 sm:w-[120px]"
                        type="Number"
                        placeholder="250"
                    />
                </div>
            </div>

            {/* Product Sizes */}
            <div>
                <p className="mb-2">Product Sizes</p>
                <div className="flex md:gap-3 gap-2">
                    {["S", "M", "L", "XL", "XXL"].map((size) => (
                        <div
                            key={size}
                            onClick={() =>
                                setSizes((prev) =>
                                    prev.includes(size) ? prev.filter((item) => item !== size) : [...prev, size]
                                )
                            }
                        >
                            <p
                                className={`${sizes.includes(size) ? "bg-pink-100" : "bg-slate-200"}  px-3 py-1 cursor-pointer`}
                            >
                                {size}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bestseller Checkbox */}
            <div className="flex gap-2 mt-2">
                <input onChange={() => setBestseller((prev) => !prev)} checked={bestseller} type="checkbox" id="bestseller" />
                <label className="cursor-pointer" htmlFor="bestseller">Add to Bestseller</label>
            </div>

            {/* Submit Button */}
            <button type="submit" className="w-28 py-3 mt-4 bg-black text-white">ADD</button>
        </form>
    );
};

export default Add;