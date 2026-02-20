import MainBanner from '../components/MainBanner'
import Categories from '../components/Categories'
import BestSeller from '../components/BestSeller'
import BottomBanner from '../components/BottomBanner'


const Home = () => {
  return (
    <div className='mt-10'>
      {/* Home composition stays declarative so section order is easy to iterate on. */}
      <MainBanner />
      <Categories />
      <BestSeller />
      <BottomBanner/>
    </div>
  )
}

export default Home
