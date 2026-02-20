import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const Navbar = () => {
  // Local UI-only state stays here; auth/cart state stays in context.
  const [open, setOpen] = useState(false)
  const [profileDropdown, setProfileDropdown] = useState(false)
  const { user, setShowUserLogin, navigate, setSearchQuery, searchQuery, getCartCount, axios, backendUrl, token, logoutUser } = useAppContext();

 

  const logout = async () => {
  try {
    if (token) {
      await axios.get(backendUrl + '/api/user/logout', {
        headers: { Authorization: `Bearer ${token}` }
      });
    }
  } catch (error) {
    // optional: toast.error(error.message)
  } finally {
    logoutUser(false);   // clears local token + user in context
    navigate('/');
    setProfileDropdown(false);
    toast.success('Logged out successfully');
  }
};


  const handleSellerClick = () => {
     window.open('/seller','_blank')
   
  }

  const handleMyOrdersClick = () => {
    navigate('/my-orders')
    setProfileDropdown(false)
  }

  useEffect(() => {
    // Auto-route to listing when users type search, keeping discovery friction low.
    if (searchQuery.length > 0) {
      navigate("/products")
    }
  }, [searchQuery])

  // Close mobile menu when screen size changes
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 640) { // sm breakpoint
        setOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Click-outside guards avoid dropdowns getting "stuck" open on desktop.
      if (profileDropdown && !event.target.closest('.profile-dropdown')) {
        setProfileDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [profileDropdown])

  return (
    <nav className="sticky top-0 flex items-center justify-between px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-32 py-3 sm:py-4 border-b border-gray-300 bg-white transition-all z-50 w-full">

      <NavLink to='/' onClick={() => setOpen(false)} className="flex-shrink-0">
        <img className="h-8 sm:h-9" src={assets.logo} alt="logo" />
        {/* <img className="h-20 sm:h-24 md:h-32 lg:h-40" src={assets.logo} alt="logo" /> */}
      </NavLink>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-8">
        <NavLink to='/' className="text-sm lg:text-base hover:text-primary transition-colors">Home</NavLink>
        <NavLink to='/products' className="text-sm lg:text-base hover:text-primary transition-colors">All Product</NavLink>
        <NavLink to='/contact' className="text-sm lg:text-base hover:text-primary transition-colors">Contact</NavLink>
        <NavLink to='/about' className="text-sm lg:text-base hover:text-primary transition-colors">About</NavLink>

        {/* Search Bar - Hidden on smaller screens */}
        <div className="hidden xl:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full min-w-[200px]">
          <input
            onChange={(e) => setSearchQuery(e.target.value)}
            className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
            type="text"
            placeholder="Search products"
          />
          <img src={assets.search_icon} alt='search' className='w-4 h-4 flex-shrink-0' />
        </div>

        <div onClick={() => navigate("/cart")} className="relative cursor-pointer">
          <img src={assets.nav_cart_icon} alt='cart' className='w-5 lg:w-6 opacity-80' />
          <button className="absolute -top-2 -right-3 text-xs text-white bg-primary w-[18px] h-[18px] rounded-full flex items-center justify-center">
            {getCartCount()}
          </button>
        </div>

        <div className="flex items-center gap-2 lg:gap-3">
          {!user ? (
            <button
              onClick={() => setShowUserLogin(true)}
              className="cursor-pointer px-3 lg:px-4 xl:px-6 py-1.5 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm lg:text-base whitespace-nowrap"
            >
              User
            </button>
          ) : (
            <div className='relative profile-dropdown flex flex-col items-center'>
              <img
                src={assets.profile_icon}
                className='w-8 lg:w-10 cursor-pointer hover:opacity-80 transition-opacity'
                alt="Profile"
                onClick={() => setProfileDropdown(!profileDropdown)}
                onMouseEnter={() => setProfileDropdown(true)}
              />
              {/* User Name Section */}
              <div className="text-xs lg:text-sm text-gray-700 mt-1 font-medium max-w-[80px] lg:max-w-[100px] truncate">
                {user.name}
              </div>
              {profileDropdown && (
                <ul
                  className='absolute top-12 lg:top-14 right-0 bg-white shadow-lg border border-gray-200 py-2 w-36 lg:w-40 rounded-md text-sm z-[70] animate-in fade-in duration-200'
                  onMouseLeave={() => setProfileDropdown(false)}
                >
                  <li
                    onClick={handleMyOrdersClick}
                    className='px-4 py-2.5 hover:bg-primary/10 cursor-pointer transition-colors duration-150 whitespace-nowrap'
                  >
                    My Orders
                  </li>
                  <li
                    onClick={logout}
                    className='px-4 py-2.5 hover:bg-primary/10 cursor-pointer transition-colors duration-150'
                  >
                    Logout
                  </li>
                </ul>
              )}
            </div>
          )}

          {!user && (
            <button
              onClick={handleSellerClick}
              className="cursor-pointer px-2 lg:px-3 xl:px-4 py-1.5 bg-gray-800 hover:bg-gray-700 transition text-white rounded-full text-sm lg:text-base whitespace-nowrap"
            >
              Seller
            </button>
          )}
        </div>
      </div>

      {/* Tablet Menu (sm to md) */}
      <div className="hidden sm:flex md:hidden items-center gap-3">
        <NavLink to='/' className="text-sm hover:text-primary transition-colors">Home</NavLink>
        <NavLink to='/products' className="text-sm hover:text-primary transition-colors">Products</NavLink>
        <NavLink to='/contact' className="text-sm hover:text-primary transition-colors">Contact</NavLink>
        <NavLink to='/about' className="text-sm hover:text-primary transition-colors">About</NavLink>

        {/* Search Icon for Tablet */}
        <div onClick={() => navigate("/products")} className="cursor-pointer p-1">
          <img src={assets.search_icon} alt='search' className='w-5 h-5 opacity-70 hover:opacity-100 transition-opacity' />
        </div>

        <div onClick={() => navigate("/cart")} className="relative cursor-pointer">
          <img src={assets.nav_cart_icon} alt='cart' className='w-5 opacity-80' />
          <button className="absolute -top-2 -right-3 text-xs text-white bg-primary w-[16px] h-[16px] rounded-full flex items-center justify-center">
            {getCartCount()}
          </button>
        </div>

        <div className="flex items-center gap-2">
          {!user ? (
            <button
              onClick={() => setShowUserLogin(true)}
              className="cursor-pointer px-3 py-1 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm"
            >
              User
            </button>
          ) : (
            <div className='relative profile-dropdown flex flex-col items-center'>
              <img
                src={assets.profile_icon}
                className='w-8 cursor-pointer hover:opacity-80 transition-opacity'
                alt="Profile"
                onClick={() => setProfileDropdown(!profileDropdown)}
                onMouseEnter={() => setProfileDropdown(true)}
              />
              {/* User Name Section */}
              <div className="text-xs text-gray-700 mt-1 font-medium max-w-[70px] truncate">
                {user.name}
              </div>
              {profileDropdown && (
                <ul
                  className='absolute top-12 right-0 bg-white shadow-lg border border-gray-200 py-2 w-32 rounded-md text-sm z-[70] animate-in fade-in duration-200'
                  onMouseLeave={() => setProfileDropdown(false)}
                >
                  <li
                    onClick={handleMyOrdersClick}
                    className='px-4 py-2.5 hover:bg-primary/10 cursor-pointer transition-colors duration-150'
                  >
                    My Orders
                  </li>
                  <li
                    onClick={logout}
                    className='px-4 py-2.5 hover:bg-primary/10 cursor-pointer transition-colors duration-150'
                  >
                    Logout
                  </li>
                </ul>
              )}
            </div>
          )}

          {!user && (
            <button
              onClick={handleSellerClick}
              className="cursor-pointer px-2 py-1 bg-gray-800 hover:bg-gray-700 transition text-white rounded-full text-sm"
            >
              Seller
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu Button */}
      <div className='flex items-center gap-3 sm:hidden'>
        {/* Search Icon for Mobile */}
        <div onClick={() => navigate("/products")} className="cursor-pointer p-1">
          <img src={assets.search_icon} alt='search' className='w-5 h-5 opacity-70 hover:opacity-100 transition-opacity' />
        </div>

        <div onClick={() => navigate("/cart")} className="relative cursor-pointer">
          <img src={assets.nav_cart_icon} alt='cart' className='w-5 opacity-80' />
          <button className="absolute -top-2 -right-3 text-xs text-white bg-primary w-[16px] h-[16px] rounded-full flex items-center justify-center">
            {getCartCount()}
          </button>
        </div>
        <button
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          className="p-1"
        >
          <img src={assets.menu_icon} alt='menu' className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {open && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-200 py-4 flex flex-col gap-1 px-4 text-sm sm:hidden z-[70]">
          <NavLink
            to="/"
            onClick={() => setOpen(false)}
            className="w-full py-3 px-2 hover:bg-gray-50 rounded transition-colors"
          >
            Home
          </NavLink>
          <NavLink
            to="/products"
            onClick={() => setOpen(false)}
            className="w-full py-3 px-2 hover:bg-gray-50 rounded transition-colors"
          >
            All Product
          </NavLink>
          {user &&
            <NavLink
              to="/my-orders"
              onClick={() => setOpen(false)}
              className="w-full py-3 px-2 hover:bg-gray-50 rounded transition-colors"
            >
              My Orders
            </NavLink>
          }
          <NavLink
            to="/contact"
            onClick={() => setOpen(false)}
            className="w-full py-3 px-2 hover:bg-gray-50 rounded transition-colors"
          >
            Contact
          </NavLink>
          <NavLink
            to="/about"
            onClick={() => setOpen(false)}
            className="w-full py-3 px-2 hover:bg-gray-50 rounded transition-colors"
          >
            About
          </NavLink>

          {/* Search Bar for Mobile */}
          <div className="flex items-center text-sm gap-2 border border-gray-300 px-3 py-2 rounded-full mt-2 mb-2">
            <input
              onChange={(e) => setSearchQuery(e.target.value)}
              className="py-1 w-full bg-transparent outline-none placeholder-gray-500"
              type="text"
              placeholder="Search products"
            />
            <img src={assets.search_icon} alt='search' className='w-4 h-4 flex-shrink-0' />
          </div>

          <div className="flex flex-col gap-3 mt-2 pt-4 border-t border-gray-200">
            {!user ? (
              <button
                onClick={() => {
                  setOpen(false);
                  setShowUserLogin(true);
                }}
                className="w-full py-2 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm font-medium"
              >
                User
              </button>
            ) : (
              <div className="flex flex-col items-center mb-3">
                <img
                  src={assets.profile_icon}
                  className='w-10 mb-2'
                  alt="Profile"
                />
                <div className="text-sm text-gray-700 font-medium">
                  {user.name}
                </div>
              </div>
            )}

            {user && (
              <button
                onClick={() => {
                  setOpen(false);
                  logout();
                }}
                className="w-full py-2 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm font-medium"
              >
                Logout
              </button>
            )}

            {!user && (
              <button
                onClick={() => {
                  setOpen(false);
                  handleSellerClick();
                }}
                className="w-full py-2 bg-gray-800 hover:bg-gray-700 transition text-white rounded-full text-sm font-medium"
              >
                Seller
              </button>
            )}
          </div>
        </div>
      )}

    </nav>
  )
}

export default Navbar
