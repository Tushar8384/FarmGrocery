import React, { useEffect, useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'
import toast from 'react-hot-toast'

const Orders = () => {
    // Keep fetch/update state explicit for reliable admin feedback loops.
    const { currency, axios, backendUrl, sellerToken } = useAppContext()
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const statusOptions = [
        { value: 'Order Processing', label: 'Order Processing' },
        { value: 'Out for Delivery', label: 'Out for Delivery' },
        { value: 'Delivered', label: 'Delivered' },
        { value: 'Cannot Deliver to this Address', label: 'Cannot Deliver to this Address' }
    ]

    const getPaymentStatus = (order) => {
        if (order.paymentType === 'COD') {
            return 'COD'
        } else if (order.paymentType === 'Online') {
            return order.isPaid ? 'Payment Successful' : 'Payment Pending'
        }
        return order.paymentType
    }

    const fetchOrders = async () => {
        try {
            setLoading(true)
            setError(null)
            const { data } = await axios.get(backendUrl + '/api/order/seller', {
                headers: { Authorization: `Bearer ${sellerToken}` }
            });


            if (data.success) {
                setOrders(data.orders || [])
            } else {
                setError(data.message || "Failed to fetch orders")
                setOrders([])
                toast.error(data.message)
            }
        } catch (error) {
            console.log("Error fetching orders:", error);
            setError("Failed to load orders")
            setOrders([])
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    };

    const updateOrderStatus = async (orderId, newStatus) => {
        try {
            const { data } = await axios.put(
                backendUrl + `/api/order/status/${orderId}`,
                { status: newStatus },
                { headers: { Authorization: `Bearer ${sellerToken}` } }
            );


            if (data.success) {
                // Optimistically reconcile local state so admins see status changes immediately.
                setOrders(prevOrders =>
                    prevOrders.map(order =>
                        order.id === orderId
                            ? { ...order, status: newStatus }
                            : order
                    )
                );
                toast.success('Order status updated successfully');
            } else {
                toast.error(data.message || 'Failed to update order status');
            }
        } catch (error) {
            console.log("Error updating order status:", error);
            toast.error('Failed to update order status');
        }
    };

    useEffect(() => {
        fetchOrders();
    }, [])

    if (loading) {
        return (
            // <div className='no-scrollbar flex-1 h-[95vh] overflow-y-scroll'>
            <div style={{ maxHeight: 'none', overflow: 'visible' }}
                className='bg-white px-8 py-8 borser rounded w-full max-w-4xl'>
                <div className="md:p-10 p-4">
                    <h2 className="text-lg font-medium mb-4">Orders List</h2>
                    <div className="flex justify-center items-center py-16">
                        <div className="text-gray-500">Loading orders...</div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        // <div className='no-scrollbar flex-1 h-[95vh] overflow-y-scroll'>
        <div style={{ maxHeight: 'none', overflow: 'visible' }}
            className='bg-white px-8 py-8 borser rounded w-full max-w-4xl'>
            <div className="md:p-10 p-4 space-y-4">
                <h2 className="text-lg font-medium">Orders List</h2>

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
                        {error}
                    </div>
                )}

                {orders.length === 0 ? (
                    <div className="flex flex-col justify-center items-center py-16">
                        <div className="text-gray-500 text-lg mb-4">No orders found</div>
                        <div className="text-gray-400 text-sm">Orders will appear here when customers place them.</div>
                    </div>
                ) : (
                    orders.map((order, index) => (
                        <div key={order.id || index} className="flex flex-col md:items-center md:flex-row gap-5 justify-between p-5 max-w-4xl rounded-md border border-gray-300">

                            <div className="flex gap-5 max-w-80">
                                <img className="w-12 h-12 object-cover" src={assets.box_icon} alt="boxIcon" />
                                <div>
                                    {order.items && order.items.length > 0 ? (
                                        order.items.map((item, itemIndex) => (
                                            <div key={itemIndex} className="flex flex-col">
                                                <p className="font-medium">
                                                    {item.productName || 'Product Name'}{" "}
                                                    <span className="text-primary">x {item.quantity || 1}</span>
                                                </p>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="font-medium text-gray-500">No items</p>
                                    )}
                                </div>
                            </div>

                            <div className="text-sm md:text-base text-black/60">
                                {order.address ? (
                                    <>
                                        <p className='text-black/80'>
                                            {order.address.firstName || ''} {order.address.lastName || ''}
                                        </p>
                                        <p>{order.address.street || ''}, {order.address.city || ''}</p>
                                        <p>{order.address.state || ''}, {order.address.zipcode || ''}, {order.address.country || ''}</p>
                                        <p>{order.address.phone || ''}</p>
                                    </>
                                ) : (
                                    <p className="text-gray-500">Address not available</p>
                                )}
                            </div>

                            <p className="font-medium text-lg my-auto">
                                {currency}{order.amount || 0}
                            </p>

                            <div className="flex flex-col text-sm md:text-base text-black/60">
                                <p>Method: {order.paymentType || 'N/A'}</p>
                                <p>Date: {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'N/A'}</p>
                                <p>Payment: {getPaymentStatus(order)}</p>

                                {/* Status Dropdown */}
                                <div className="mt-2">
                                    <label className="block text-xs text-gray-600 mb-1">Status:</label>
                                    <select
                                        value={order.status || 'Order Placed'}
                                        onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                    >
                                        {/* Show current status if it's "Order Placed" */}
                                        {(order.status === 'Order Placed' || !order.status) && (
                                            <option value="Order Placed">Order Placed</option>
                                        )}
                                        {statusOptions.map((option) => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}

export default Orders
