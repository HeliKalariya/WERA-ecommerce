import { useNavigate } from "react-router-dom";
import women from '../assets/women.webp';
import men from '../assets/men.webp';
import kids from '../assets/kids.webp';
import Title from "./Title";
export default function FashionCategories() {
  const navigate = useNavigate();

  const categories = [
    { name: "WOMEN", image: women, value: "Women" },
    { name: "MEN", image: men, value: "Men" },
    { name: "KIDS", image: kids, value: "Kids" },
  ];

  const handleCategoryClick = (category) => {
    navigate(`/collection?category=${category}`);
    window.scrollTo(0, 0);  // Scroll to the top of the page

  };

  return (
    <div className="py-20  text-center bg-[#ebebeb] relative z-10">
 <div className="text-center py-8 text-3xl">
                <Title text1={"SHOP BY"} text2={"CATEGORY"} />
                
            </div>    
      <div className="flex flex-col md:flex-row justify-center gap-5">
        {categories.map((category) => (
          <div
            key={category.value}
            className="relative w-70 h-70 md:w-80 md:h-70 xl:h-80 rounded-full overflow-hidden transition-transform transform  cursor-pointer"
            onClick={() => handleCategoryClick(category.value)}
          >
            <img 
              src={category.image} 
              alt={`${category.name} Fashion`} 
              className="w-full h-full object-cover hover:opacity-90 hover:scale-110 transition-opacity duration-300"
            />
            <div className="absolute bottom-0 w-full bg-white bg-opacity-70 text-center py-3">
              <span className="text-lg font-semibold">{category.name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
