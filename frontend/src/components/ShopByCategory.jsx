import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import rightarrow from '../assets/rightarrow.png'; // Default right arrow
import whitearrow from '../assets/whitearrow1.png';  // White arrow for hover
import sweatshirts from '../assets/sweatshirts.avif';
import salwarsuit from '../assets/salwarsuit1.jpg';
import tshirt from '../assets/t-shirt1.jpg';
import saree from '../assets/saree.jpg';
import dresses from '../assets/dresses.jpg';
import shirt from '../assets/shirts.jpg';
import Title from "./Title";

const categories = [
  { title: "T-Shirts", image: tshirt },
  { title: "Sweatshirt", image: sweatshirts },
  { title: "Salwar Suits", image: salwarsuit },
  { title: "Sarees", image: saree },
  { title: "Shirts", image: shirt },
  { title: "Dresses", image: dresses },
];

export default function ShopByCategory() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleCategoryClick = (subCategory) => {
    navigate(`/collection?subCategory=${subCategory}`);
    window.scrollTo(0, 0); 
  };

  const getVisibleCategories = () => {
    return [
      categories[currentIndex % categories.length],
      categories[(currentIndex + 1) % categories.length],
      categories[(currentIndex + 2) % categories.length],
      categories[(currentIndex + 3) % categories.length],
    ];
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % categories.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + categories.length) % categories.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full py-8 bg-[#ebebeb] relative z-10">
      <div className="flex justify-between items-center mb-4 px-4 sm:px-6">
        <div className="text-center py-4 text-xl sm:text-2xl">
          <Title text1={"SHOP BY"} text2={"SUBCATEGORY"} />
        </div>
        <div className="flex gap-2">
          <button onClick={prevSlide} className="p-1 sm:p-2 rounded-full">
            <img src={rightarrow} className="rotate-180 w-4 sm:w-6 h-4 sm:h-6" alt="Previous" />
          </button>
          <button onClick={nextSlide} className="p-1 sm:p-2 rounded-full">
            <img src={rightarrow} className="w-4 sm:w-6 h-4 sm:h-6" alt="Next" />
          </button>
        </div>
      </div>

      <div className="relative flex items-center">
        <div className="flex overflow-hidden space-x-2 sm:space-x-4 w-full justify-center">
          {getVisibleCategories().map((category, index) => (
            <div
              key={index}
              className="w-[160px] sm:w-[250px] transition-transform transform ease-in-out duration-300"
              onClick={() => handleCategoryClick(category.title)}
            >
              <div className="relative w-[160px] sm:w-[250px] h-[250px] sm:h-[400px] overflow-hidden group">
                <img 
                  src={category.image} 
                  alt={category.title} 
                  className="w-full h-full object-cover transition-transform transform group-hover:scale-95" 
                />
                <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 text-black">
                  <h3 className="text-xs sm:text-lg font-semibold">{category.title}</h3>
                  <span className="text-[10px] sm:text-sm">Shop Now</span>
                </div>
                <a 
                  href="#"
                  className="absolute bottom-2 sm:bottom-4 right-2 sm:right-4 p-1 sm:p-2 bg-white rounded-full shadow-md group-hover:bg-black transition-all duration-300"
                >
                  <img 
                    src={rightarrow} 
                    className="w-3 sm:w-4 h-3 sm:h-4 group-hover:hidden transition-all duration-300" 
                    alt="Go to category" 
                  />
                  <img 
                    src={whitearrow} 
                    className="w-3 sm:w-4 h-3 sm:h-4 group-hover:block hidden transition-all duration-300" 
                    alt="Go to category" 
                  />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center mt-3 gap-1 sm:gap-2">
        {categories.map((_, index) => (
          <span
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-1.5 sm:h-2 w-1.5 sm:w-2 rounded-full cursor-pointer ${
              index === currentIndex % categories.length ? "bg-black" : "bg-gray-400"
            }`}
          ></span>
        ))}
      </div>
    </div>
  );
}
