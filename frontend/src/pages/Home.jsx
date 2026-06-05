import BestSeller from "../components/BestSeller"
import FashionCategories from "../components/FashionCategories"
import Hero from "../components/Hero"
import LatestCollection from "../components/LatestCollection"
import NewsletterBox from "../components/NewsletterBox"
import OurPolicy from "../components/OurPolicy"
import Promo from "../components/Promo"
import ShopByCategory from "../components/ShopByCategory"

const Home = () => {
  return (
    <div>
      <Hero />
      
      <FashionCategories />
      <LatestCollection />
      <ShopByCategory />
      <BestSeller />
      <Promo />
      <OurPolicy />
      <NewsletterBox />
    </div>
  )
}

export default Home
