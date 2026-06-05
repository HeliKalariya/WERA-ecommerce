import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";

const Sidebar = () => {
  return (
    <div className="w-[18%] min-h-screen border">
      <div className="flex flex-col gap-4 pt-6 pl-[20%] text-[15px]">
        <NavLink className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l" to="/add">
          <img className="w-5 h-5" src={assets.add_icon} />
          <p className="hidden md:block">Add Items</p>
        </NavLink>
        <NavLink className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l" to="/list">
          <img className="w-5 h-5" src={assets.order_icon} />
          <p className="hidden md:block">List Items</p>
        </NavLink>
        <NavLink className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l" to="/orders">
          <img className="w-5 h-5" src={assets.order_icon} />
          <p className="hidden md:block">Orders</p>
        </NavLink>
        <NavLink className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l" to="/orders/shipped">
          <img className="w-5 h-5" src={assets.order_icon} />
          <p className="hidden md:block">Shipped Orders</p>
        </NavLink>
        <NavLink className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l" to="/orders/delivered">
          <img className="w-5 h-5" src={assets.order_icon} />
          <p className="hidden md:block">Delivered Orders</p>
        </NavLink>
        <NavLink className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l" to="/orders/canceled">
          <img className="w-5 h-5" src={assets.order_icon} />
          <p className="hidden md:block">Canceled Orders</p>
        </NavLink>
        <NavLink className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l" to="/orders/returned">
          <img className="w-5 h-5" src={assets.order_icon} />
          <p className="hidden md:block">Returned Orders</p>
        </NavLink>
        <NavLink className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l" to="/coupons">
          <img className="w-5 h-5" src={assets.order_icon} /> {/* Add a coupon icon in assets */}
          <p className="hidden md:block">Coupons</p>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
