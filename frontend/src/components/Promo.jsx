import girl from '../assets/girl1.png';
import { useNavigate } from 'react-router-dom';

const Promo = () => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-auto bg-[#e2cdae] text-black">
      
      {/* Wrapper to handle content layout */}
      <div className="relative w-full h-auto lg:h-screen flex flex-row md:flex-row items-center px-6 md:px-12">
        
        {/* Content (Text) on Left */}
        <div className="relative z-10 w-1/2 text-left">
          <h2 className="text-xl md:text-3xl font-bold md:mt-2">Limited Time Offer</h2>
          <p className="md:mt-3 text-xs md:text-md">
         

Shop the latest trends and elevate your style with our exclusive collection. Designed for comfort, crafted for elegance—because you deserve the best.

          </p>
          <p className="md:mt-3 font-semibold text-xs md:text-lg">
            Get 20% OFF on all products! Use Code: <span className="font-bold">OFF20</span>
          </p>
          <button 
            onClick={() => navigate('/collection')} 
            className="md:mt-4 mb-4 bg-white text-xs md:text-lg text-black font-semibold py-2 px-4 md:px-6 rounded shadow-md hover:bg-gray-200 transition"
          >
            SHOP NOW
          </button>
        </div>

        {/* Image for sm & md screens (side by side) */}
        <div className="block lg:hidden w-1/2 flex justify-end">
          <img 
            src={girl} 
            alt="Special Edition" 
            className="w-full h-50  md:h-100 object-cover"
          />
        </div>
      </div>

      {/* Image Background for lg & xl screens */}
      <div className="hidden lg:block fixed right-0 top-0 h-screen w-1/2">
        <img 
          src={girl} 
          alt="Special Edition" 
          className="w-full h-full object-cover opacity-80"
        />
      </div>

    </div>
  );
};

export default Promo;
