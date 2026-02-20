import React, { useState, useEffect } from 'react'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const SellerLogin = () => {
  // Keep seller auth flow isolated from user auth to avoid token mix-ups.
  const { backendUrl, setSellerToken, setSeller, navigate, axios } = useAppContext()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    try {
      const { data } = await axios.post(backendUrl + '/api/seller/login', { email, password })
      
      if (data.success) {
        setSellerToken(data.token)
        setSeller(data.seller)
        toast.success('Seller logged in successfully')
        navigate('/seller')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.error(error)
      toast.error(error.response?.data?.message || error.message)
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-primary'>
      <form onSubmit={onSubmitHandler} className='bg-white p-8 rounded-lg shadow-lg w-96'>
        <h2 className='text-2xl font-bold mb-6 text-center text-gray-800'>Seller Login</h2>
        <div className='mb-4'>
          <label className='block text-gray-700 text-sm font-bold mb-2'>Email</label>
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className='w-full p-2 border border-gray-300 rounded focus:outline-none focus:border-primary'
            required
            placeholder="your@email.com"
          />
        </div>
        <div className='mb-6'>
          <label className='block text-gray-700 text-sm font-bold mb-2'>Password</label>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className='w-full p-2 border border-gray-300 rounded focus:outline-none focus:border-primary'
            required
            placeholder="********"
          />
        </div>
        <button type="submit" className='w-full bg-primary text-white py-2 rounded hover:bg-primary-dull transition-colors'>
          Login
        </button>
      </form>
    </div>
  )
}

export default SellerLogin


