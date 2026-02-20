import React from 'react'
import Contact from './pages/Contact';
import Navbar from './components/Navbar'
import About from './pages/About';
import { Route, Routes, useLocation,Navigate } from 'react-router-dom'
import Home from './pages/Home'
import { Toaster } from "react-hot-toast";
import Footer from './components/Footer';
import { useAppContext } from './context/AppContext';
import Login from './components/Login';
import AllProducts from './pages/AllProducts';
import ProductCategory from './pages/ProductCategory';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import AddAddress from './pages/AddAddress';
import MyOrders from './pages/MyOrders';
import SellerLogin from './components/seller/SellerLogin';
import SellerLayout from './pages/seller/SellerLayout';
import AddProduct from './pages/seller/AddProduct';
import ProductList from './pages/seller/ProductList';
import Orders from './pages/seller/Orders';
import Loading from './components/Loading';
import BestSeller from './components/BestSeller';
import FAQs from './pages/FAQs';
import ScrollToTop from "./components/ScrollToTop";
import PaymentSuccess from './pages/PaymentSuccess';

const App = () => {
  // Split seller/public shell once so layout rules stay centralized.
  const isSellerPath = useLocation().pathname.includes("seller");
  const { showUserLogin, isSeller, isLoading } = useAppContext();

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className='text-default min-h-screen text-gray-700 bg-white flex flex-col'>
      {!isSellerPath && <Navbar />}
      {showUserLogin && <Login />}
      <Toaster />
      <ScrollToTop />

      <div className={`flex-1 ${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}>
        {/* Keep route config in one place to make auth-gated paths easier to audit. */}
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/products' element={<AllProducts />} />
          <Route path='/products/:category' element={<ProductCategory />} />
          <Route path='/products/:category/:id' element={<ProductDetails />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/add-address' element={<AddAddress />} />
          <Route path='/my-orders' element={<MyOrders />} />
          <Route path='/loader' element={<Loading />} />
          <Route path='/about' element={<About />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path='/best-sellers' element={
            <div className="min-h-[60vh] py-8">
              <BestSeller />
            </div>
          } />
          <Route path='/faqs' element={<FAQs />} />
          <Route path='/seller/login' element={<SellerLogin />} />
          <Route path='/seller' element={isSeller ? <SellerLayout /> : <Navigate to='/seller/login' />}>
            <Route index element={<AddProduct />} />
            <Route path='product-list' element={<ProductList />} />
            <Route path='orders' element={<Orders />} />
          </Route>
        </Routes>
      </div>

      {!isSellerPath && <Footer />}
    </div>
  )
}

export default App;


          

          
