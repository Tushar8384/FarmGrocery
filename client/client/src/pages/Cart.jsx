import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import toast from "react-hot-toast";

const Cart = () => {
    // FIX: Added backendUrl and token to the destructured context variables
    const { products, currency, cartItems, removeFromCart, addToCart, getCartCount, navigate, getCartAmount, axios, user, setCartItems, backendUrl, token } = useAppContext()
    const [cartArray, setCartArray] = useState([])
    const [addresses, setAddresses] = useState([])
    const [showAddress, setShowAddress] = useState(false)
    const [selectedAddress, setSelectedAddress] = useState(null)
    const [paymentOption, setPaymentOption] = useState("COD")

    const getCart = () => {
        // Build a render-friendly cart view by joining item quantities with latest product details.
        let tempArray = []
        for (const key in cartItems) {
            const product = products.find((item) => String(item.id) === String(key))
            if (product) {
                product.quantity = cartItems[key]
                tempArray.push(product)
            }
        }
        setCartArray(tempArray)
    }

    const getUserAddress = async () => {
        try {
            // FIX: Added backendUrl and Authorization header
            const { data } = await axios.get(backendUrl + '/api/address/get', {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (data.success) {
                setAddresses(data.addresses)
                if (data.addresses.length > 0) {
                    setSelectedAddress(data.addresses[0])
                }
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            toast.error(error.message)
        }
    }

    const placeOrder = async () => {
        try {
            if (!selectedAddress) {
                return toast.error("Please select an address")
            }

            // Place Order with COD
            if (paymentOption === "COD") {
                // FIX: Added backendUrl and Authorization header
                const { data } = await axios.post(backendUrl + '/api/order/cod', {
                    userId: user._id,
                    items: cartArray.map(item => ({ product: item.id, quantity: item.quantity })),
                    address: selectedAddress
                }, {
                    headers: { Authorization: `Bearer ${token}` }
                })

                if (data.success) {
                    toast.success(data.message)
                    setCartItems({})
                    navigate('/my-orders')
                } else {
                    toast.error(data.message)
                }
            } else {
                // Place Order with Stripe
                // FIX: Added backendUrl and Authorization header
                const { data } = await axios.post(backendUrl + '/api/order/stripe', {
                    userId: user._id,
                    items: cartArray.map(item => ({ product: item.id, quantity: item.quantity })),
                    address: selectedAddress
                }, {
                    headers: { Authorization: `Bearer ${token}` }
                })

                if (data.success) {
                    window.location.replace(data.url)
                } else {
                    toast.error(data.message)
                }
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    // Clear cart when user logs out
    useEffect(() => {
        if (!user) {
            setCartItems({})
            setCartArray([])
            setAddresses([])
            setSelectedAddress(null)
        }
    }, [user, setCartItems])

    useEffect(() => {
        if (products.length > 0 && cartItems && user) {
            getCart()
        }
    }, [products, cartItems, user])

    useEffect(() => {
        if (user && token) { // Ensure token exists before fetching address
            getUserAddress()
        }
    }, [user, token])

    // Don't render cart if user is not logged in
    if (!user) {
        return (
            <div className="flex flex-col items-center justify-center mt-16 py-20">
                <h1 className="text-2xl font-medium text-gray-500 mb-4">Please login to view your cart</h1>
                <button 
                    onClick={() => navigate('/')} 
                    className="px-6 py-2 bg-primary text-white rounded hover:bg-primary-dull transition"
                >
                    Go to Home
                </button>
            </div>
        )
    }

    return products.length > 0 && cartItems ? (
        <div className="flex flex-col md:flex-row mt-16">
            <div className='flex-1 max-w-4xl'>
                <h1 className="text-3xl font-medium mb-6">
                    Shopping Cart <span className="text-sm text-primary">{getCartCount()} Items</span>
                </h1>

                <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
                    <p className="text-left">Product Details</p>
                    <p className="text-center">Subtotal</p>
                    <p className="text-center">Action</p>
                </div>

                {cartArray.map((product, index) => (
                    <div key={index} className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 items-center text-sm md:text-base font-medium pt-3">
                        <div className="flex items-center md:gap-6 gap-3">
                            <div onClick={() => {
                                navigate(`/products/${product.category.toLowerCase()}/${product.id}`); scrollTo(0, 0)
                            }} className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 rounded">
                                <img className="max-w-full h-full object-cover" src={product.images?.[0]} alt={product.name} />
                            </div>
                            <div>
                                <p className="hidden md:block font-semibold">{product.name}</p>
                                <div className="font-normal text-gray-500/70">
                                    {/* Product Weight - Added above category */}
                                    <p>Weight: <span className="font-medium text-gray-600">{product.weight || "1 kg"}</span></p>
                                    <p>Category: <span>{product.category}</span></p>
                                </div>
                            </div>
                        </div>
                        <p className="text-center">{currency}{product.offerPrice * product.quantity}</p>

                        <div className="flex items-center justify-center gap-2">
                            <button
                                onClick={() => removeFromCart(product.id)}
                                className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md hover:bg-gray-100 transition"
                            >
                                -
                            </button>
                            <span className="w-8 text-center font-medium">{cartItems[product.id]}</span>
                            <button
                                onClick={() => addToCart(product.id)}
                                className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md hover:bg-gray-100 transition"
                            >
                                +
                            </button>
                        </div>
                    </div>)
                )}

                <button onClick={() => { navigate("/products"); scrollTo(0, 0) }} className="group cursor-pointer flex items-center mt-8 gap-2 text-primary font-medium">
                    <img className="group-hover:-translate-x-1 transition" src={assets.arrow_right_icon_colored} alt="arrow" />
                    Continue Shopping
                </button>

            </div>

            <div className="max-w-[360px] w-full bg-gray-100/40 p-5 max-md:mt-16 border border-gray-300/70">
                <h2 className="text-xl md:text-xl font-medium">Order Summary</h2>
                <hr className="border-gray-300 my-5" />

                <div className="mb-6">
                    <p className="text-sm font-medium uppercase">Delivery Address</p>
                    <div className="relative flex justify-between items-start mt-2">
                        <p className="text-gray-500">{selectedAddress ? `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state}, ${selectedAddress.country}` : "No address found"}</p>
                        <button onClick={() => setShowAddress(!showAddress)} className="text-primary hover:underline cursor-pointer">
                            Change
                        </button>
                        {showAddress && (
                            <div className="absolute top-12 py-1 bg-white border border-gray-300 text-sm w-full">
                                {addresses.map((address, index) => (
                                    <p key={index} onClick={() => { setSelectedAddress(address); setShowAddress(false) }} className="text-gray-500 p-2 hover:bg-gray-100 cursor-pointer">
                                        {address.street}, {address.city}, {address.state}, {address.country}
                                    </p>
                                ))}
                                <p onClick={() => navigate("/add-address")} className="text-primary text-center cursor-pointer p-2 hover:bg-primary/10">
                                    Add address
                                </p>
                            </div>
                        )}
                    </div>

                    <p className="text-sm font-medium uppercase mt-6">Payment Method</p>

                    <select onChange={e => setPaymentOption(e.target.value)} className="w-full border border-gray-300 bg-white px-3 py-2 mt-2 outline-none">
                        <option value="COD">Cash On Delivery</option>
                        <option value="Online">Online Payment</option>
                    </select>
                </div>

                <hr className="border-gray-300" />

                <div className="text-gray-500 mt-4 space-y-2">
                    <p className="flex justify-between">
                        <span>Price</span><span>{currency}{getCartAmount()}</span>
                    </p>
                    <p className="flex justify-between">
                        <span>Shipping Fee</span><span className="text-green-600">Free</span>
                    </p>
                    <p className="flex justify-between">
                        <span>Tax (2%)</span><span>{currency}{getCartAmount() * 2 / 100}</span>
                    </p>
                    <p className="flex justify-between text-lg font-medium mt-3">
                        <span>Total Amount:</span><span>
                            {currency}{getCartAmount() + getCartAmount() * 2 / 100}</span>
                    </p>
                </div>

                <button onClick={placeOrder} className="w-full py-3 mt-6 cursor-pointer bg-primary text-white font-medium hover:bg-primary-dull transition">
                    {paymentOption === "COD" ? "Place Order" : "Proceed to Checkout"}
                </button>
            </div>
        </div>
    ) : (
        <div className="flex flex-col items-center justify-center mt-16 py-20">
            <h1 className="text-2xl font-medium text-gray-500 mb-4">Your cart is empty</h1>
            <button 
                onClick={() => navigate('/products')} 
                className="px-6 py-2 bg-primary text-white rounded hover:bg-primary-dull transition"
            >
                Start Shopping
            </button>
        </div>
    )
}

export default Cart;
