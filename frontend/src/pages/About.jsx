import { assets } from "../assets/assets"
import Title from "../components/Title"
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={'ABOUT'}  text2={'US'}/>
      </div>
      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img className="w-full md:max-w-[450px]" src={assets.about_img} />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
        <p>Welcome to WEARA – your ultimate destination for fashion that fits every style, personality, and occasion. We are passionate about bringing you the best in clothing, offering a curated selection for men, women, and kids, all in one place.</p>
        <p>At WEARA, we believe that fashion is not just about what you wear, but how you wear it. Whether you are updating your wardrobe for the season, looking for that perfect outfit, or shopping for the little ones, we’ve got you covered. We offer a wide range of styles, from casual to formal, ensuring that you’ll always find something that makes you feel confident, comfortable, and stylish.</p>
        <b className="text-gray-800">Our Mission</b>
        <p>At Weara, our mission is simple: to provide the latest fashion trends for men, women, and kids, at prices that everyone can afford. Whether you’re looking for everyday essentials or the latest styles, we strive to make your shopping experience seamless, enjoyable, and memorable.</p>
        </div>

      </div>
      <div className="text-xl py-4">
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>
      <div className="flex  flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Quality Assurance:</b>
          <p className="text-gray-600">At Weara, quality is our top priority. We carefully select every piece of clothing from trusted manufacturers to ensure durability, comfort, and style. Our team inspects each product to meet the highest standards, so you can trust that you are getting only the best. From fabrics to stitching, we make sure every detail is perfect, so you can enjoy your new wardrobe with confidence.</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Convenience:</b>
          <p className="text-gray-600">We understand that shopping should be easy and hassle-free. That is why we have designed a seamless online shopping experience from start to finish. Whether you are browsing from your desktop, tablet, or phone, you can shop anytime, anywhere. With fast shipping, easy returns, and multiple payment options, we have made it convenient for you to get the fashion you want, when you want it.</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Exceptional Customer Service:</b>
          <p className="text-gray-600">Our commitment to customer satisfaction goes beyond just delivering great products. We pride ourselves on providing exceptional customer service. Whether you have questions about sizing, need help with an order, or simply want some styling advice, our dedicated support team is here for you. We are always just a call or click away, ready to assist you with a smile and ensure your shopping experience is as smooth as possible.</p>
        </div>

      </div>
      <NewsletterBox />
      
    </div>
  )
}

export default About
