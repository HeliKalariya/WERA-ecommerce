import axios from "axios";
import { useEffect, useState } from "react";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";

const List = ({ token }) => {
  const [list, setList] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubcategory, setSelectedSubcategory] = useState("");

  const categories = ["Men", "Women", "Kids"];
  const subcategories = [
    "Shirts", "Dresses", "Kurtas", "Salwar Suits", "Sarees", "Sportswear", "Cargo", "Sweatshirt",
    "T-Shirts", "Trousers", "Jeans", "Ties, Socks & Belts", "Suits & Blazers", "Sweaters", "Jackets & Coats"
  ];

  // Fetch product list with filters
  const fetchList = async () => {
    try {
      let params = {};
      if (selectedCategory) params.category = selectedCategory;
      if (selectedSubcategory) params.subcategory = selectedSubcategory;

      console.log("Fetching with params:", params); // Debugging log

      const response = await axios.get(`${backendUrl}/api/product/list`, { params });

      if (response.data.success) {
        console.log("Filtered products:", response.data.products); // Debugging log
        setList(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to fetch products. Please try again.");
    }
  };

  // Remove a product
  const removeProduct = async (id) => {
    try {
      const response = await axios.post(`${backendUrl}/api/product/remove`, { id }, { headers: { token } });
      if (response.data.success) {
        toast.success(response.data.message);
        await fetchList(); // Refresh the list after deletion
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Error removing product:", error);
      toast.error("Failed to remove product.");
    }
  };

  // Fetch list on filter change
  useEffect(() => {
    fetchList();
  }, [selectedCategory, selectedSubcategory]);

  return (
    <>
      <p className="mb-2 font-semibold text-lg">All Products List</p>

      {/* Category and Subcategory Filters */}
      <div className="flex gap-4 mb-4 flex-col md:flex-row">
        <select className="border p-2" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>

        <select className="border p-2" value={selectedSubcategory} onChange={(e) => setSelectedSubcategory(e.target.value)}>
          <option value="">All Subcategories</option>
          {subcategories.map((sub) => (
            <option key={sub} value={sub}>{sub}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        {/* Table Header */}
        <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr_1fr] items-center gap-4 py-2 px-3 md:px-0 border-gray-300 bg-gray-100 text-sm font-semibold">
          <b className="ml-4">Image</b>
          <b className="ml-20">Name</b>
          <b>Category</b>
          <b>Subcategory</b>
          <b>Price</b>
          <b className="text-center">Action</b>
        </div>

        {/* Product List */}
        {list.length > 0 ? (
          list.map((item, index) => {
            const firstColor = Object.keys(item.images)[0];
            const firstImage = firstColor ? item.images[firstColor][0] : null;

            return (
              <div
                className="grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr_1fr] items-center gap-4 py-3 md:px-0 px-3 border border-gray-300 text-sm"
                key={index}
              >
                <img className="w-12 h-15 object-cover ml-4  rounded-md" src={firstImage} alt="Product" />
                <p>{item.name}</p>
                <p>{item.category}</p>
                <p>{item.subCategory}</p>
                <p>{currency}{item.price}</p>
                <p onClick={() => removeProduct(item._id)} className="text-right md:text-center cursor-pointer text-lg text-red-500 font-bold  ">
                  X
                </p>
              </div>
            );
          })
        ) : (
          <p className="text-center text-gray-500">No products found.</p>
        )}
      </div>
    </>
  );
};

export default List;
