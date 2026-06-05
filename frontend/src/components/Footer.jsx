import { assets } from "../assets/assets"

const Footer = () => {
  return (
    <div>
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 py-10 pt-30 text-sm  relative z-10 bg-[#ebebeb]  ">
        <div>
            <img src={assets.logoweara} className="pb-5 w-32 "/>
            <p className="w-full md:w-2/3 text-gray-600">
            At WEARA, we bring you the latest fashion for men, women, and kids. With a focus on high-quality clothing and unbeatable customer service, we’re dedicated to helping you find the perfect pieces to express your unique style. From trendy collections to timeless staples, our goal is to offer clothing that makes you feel confident and comfortable every day.</p>
        </div>

        <div>
            <p className="text-xl font-medium pb-5 z-20">COMPANY</p>
            <ul className="flex flex-col gap-1 text-gray-600">
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>

        <div>
            <p className="text-xl font-medium pb-5">GET IN TOUCH</p>
            <ul className="flex flex-col gap-1 text-gray-600">
                <li>+9054907220</li>
                <li>admin@weara.com</li>
            </ul>
        </div>
      </div>
      <div>
        <hr />
        <p className="py-5 text-sm text-center relative z-10 bg-[#ebebeb]"> Copyright 2025@ weara.com - All right Reserved.</p>
      </div>
    </div>
  )
}

export default Footer
