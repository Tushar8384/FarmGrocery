import React, { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

const PaymentSuccess = () => {
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()
    const { axios, backendUrl } = useAppContext()
    const [loading, setLoading] = useState(true)
    const [success, setSuccess] = useState(false)

    useEffect(() => {
        const handlePaymentSuccess = async () => {
            try {
                // Validate payment server-side before showing a success confirmation screen.
                const orderId = searchParams.get('orderId')
                const userId = searchParams.get('userId')

                if (orderId && userId) {
                    const { data } = await axios.get(`${backendUrl}/api/order/payment-success?orderId=${orderId}&userId=${userId}`)
                    
                    if (data.success) {
                        setSuccess(true)
                    }
                }
            } catch (error) {
                console.log('Error processing payment success:', error)
            } finally {
                setLoading(false)
            }
        }

        handlePaymentSuccess()
    }, [searchParams, axios, backendUrl])

    useEffect(() => {
        if (success) {
            // Redirect to orders page after 3 seconds
            const timer = setTimeout(() => {
                navigate('/my-orders')
            }, 3000)

            return () => clearTimeout(timer)
        }
    }, [success, navigate])

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-gray-600">Processing payment...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
                {success ? (
                    <>
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
                        <p className="text-gray-600 mb-6">Your order has been placed successfully.</p>
                        <p className="text-sm text-gray-500">Redirecting to your orders in 3 seconds...</p>
                        <button 
                            onClick={() => navigate('/my-orders')}
                            className="mt-4 bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                        >
                            View Orders
                        </button>
                    </>
                ) : (
                    <>
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Failed</h2>
                        <p className="text-gray-600 mb-6">There was an issue processing your payment.</p>
                        <button 
                            onClick={() => navigate('/cart')}
                            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                        >
                            Back to Cart
                        </button>
                    </>
                )}
            </div>
        </div>
    )
}

export default PaymentSuccess
