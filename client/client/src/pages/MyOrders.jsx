import React, { useEffect, useState } from 'react'
import { useAppContext } from '../context/AppContext'

const MyOrders = () => {
    // Keep UI state explicit so loading, error, and empty states stay predictable.
    const [myOrders, setMyOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const { currency, axios, user, backendUrl, token } = useAppContext()


    // Centralize style mapping for status badges to avoid repeating class logic in JSX.
    const getStatusColor = (status) => {
        switch (status) {
            case 'Delivered':
                return 'text-green-600 bg-green-50 border-green-200'
            case 'Out for Delivery':
                return 'text-purple-600 bg-purple-50 border-purple-200'
            case 'Order Processing':
                return 'text-blue-600 bg-blue-50 border-blue-200'
            case 'Cannot Deliver to this Address':
                return 'text-red-600 bg-red-50 border-red-200'
            case 'Order Placed':
            default:
                return 'text-orange-600 bg-orange-50 border-orange-200'
        }
    }

    // Normalize payment text here so the UI layer stays focused on presentation.
    const getPaymentStatus = (order) => {
        if (order.paymentType === 'COD') {
            return 'COD'
        } else if (order.paymentType === 'Online') {
            return order.isPaid ? 'Payment Successful' : 'Payment Pending'
        }
        return order.paymentType
    }

    const fetchMyOrders = async () => {
        try {
            // Reset request state before each fetch to prevent stale errors/spinners.
            setLoading(true)
            setError(null)
            const { data } = await axios.get(backendUrl + '/api/order/user', {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (data.success) {
                setMyOrders(data.orders || [])
            } else {
                // API may fail gracefully; show message and render safe fallback.
                setError(data.message || "Failed to fetch orders")
                setMyOrders([])
            }
        } catch (error) {
            // Log for debugging while showing a friendly, non-technical message to users.
            console.log("Error fetching orders:", error);
            setError("Failed to load orders")
            setMyOrders([])
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        // Guard requests until user context is ready; avoids unnecessary unauthorized calls.
        if (user) {
            fetchMyOrders()
        } else {
            setLoading(false)
        }
    }, [user])

    if (loading) {
        return (
            <div className='mt-16 pb-16'>
                <div className='flex flex-col items-end w-max mb-8'>
                    <p className='text-2xl font-medium uppercase'>My orders</p>
                    <div className='w-16 h-0.5 bg-primary rounded-full'></div>
                </div>
                <div className="flex justify-center items-center py-16">
                    <div className="text-gray-500">Loading your orders...</div>
                </div>
            </div>
        )
    }

    if (!user) {
        return (
            <div className='mt-16 pb-16'>
                <div className='flex flex-col items-end w-max mb-8'>
                    <p className='text-2xl font-medium uppercase'>My orders</p>
                    <div className='w-16 h-0.5 bg-primary rounded-full'></div>
                </div>
                <div className="flex justify-center items-center py-16">
                    <div className="text-gray-500">Please login to view your orders</div>
                </div>
            </div>
        )
    }

    return (
        <div className='mt-16 pb-16'>
            <div className='flex flex-col items-end w-max mb-8'>
                <p className='text-2xl font-medium uppercase'>My orders</p>
                <div className='w-16 h-0.5 bg-primary rounded-full'></div>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}

            {myOrders.length === 0 ? (
                <div className="flex flex-col justify-center items-center py-16">
                    <div className="text-gray-500 text-lg mb-4">No orders found</div>
                    <div className="text-gray-400 text-sm">Start shopping to see your orders here!</div>
                </div>
            ) : (
                myOrders.map((order, index) => (
                    // Prefer stable backend IDs for keys; index remains fallback only if needed.
                    <div key={order.id || index} className='border border-gray-300 rounded-lg mb-10 p-4 py-5 max-w-4xl'>
                        <p className='flex justify-between md:items-center text-gray-400 md:font-medium max-md:flex-col'>
                            <span>OrderId : {order.id}</span>
                            <span>Payment : {getPaymentStatus(order)}</span>
                            <span>Total Amount : {currency}{order.amount}</span>
                        </p>
                        {order.items && order.items.map((item, itemIndex) => (
                            // Render each row defensively so partial order data does not break the page.
                            <div key={itemIndex}
                                className={`relative bg-white text-gray-500/70 ${order.items.length !== itemIndex + 1 && "border-b"
                                    } border-gray-300 flex flex-col md:flex-row md:items-center justify-between p-4 py-5 md:gap-16 w-full max-w-4xl`}>

                                <div className='flex items-center mb-4 md:mb-0'>
                                    <div className='bg-primary/10 p-4 rounded-lg'>
                                        <img
                                            src={item.productImage || '/placeholder.jpg'}
                                            alt={item.productName || 'Product'}
                                            className='w-16 h-16 object-cover'
                                        />
                                    </div>
                                    <div className='ml-4'>
                                        <h2 className='text-xl font-medium text-gray-800'>
                                            {item.productName || 'Product Name'}
                                        </h2>
                                        <p>Product ID: {item.productId || 'N/A'}</p>
                                    </div>
                                </div>

                                <div className='flex flex-col justify-center md:ml-8 mb-4 md:mb-0'>
                                    <p>Quantity: {item.quantity || "1"}</p>

                                    <div className="mt-2">
                                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(order.status)}`}>
                                            {order.status || 'Order Placed'}
                                        </span>
                                    </div>

                                    <p className="mt-2">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                                </div>
                                <p className='text-primary text-lg font-medium'>
                                    Amount: {currency}{(item.unitPrice || 0) * (item.quantity || 1)}
                                </p>

                            </div>
                        ))}
                    </div>
                ))
            )}
        </div>
    )
}

export default MyOrders
