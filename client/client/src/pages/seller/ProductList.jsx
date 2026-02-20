// import React, { useState } from 'react'
// import { useAppContext } from '../../context/AppContext'
// import toast from 'react-hot-toast'

// const ProductList = () => {
//     const { products, currency, axios, fetchProducts } = useAppContext()
//     const [editingProduct, setEditingProduct] = useState(null)
//     const [editForm, setEditForm] = useState({
//         name: '',
//         weight: '',
//         price: '',
//         offerPrice: '',
//         category: '',
//         description: []
//     })
//     const [newImages, setNewImages] = useState([])

//     // Get unique categories from existing products to show only categories that exist in your project
//     const getAvailableCategories = () => {
//         const uniqueCategories = [...new Set(products.map(product => product.category))]
//         return uniqueCategories.sort()
//     }

//     const toggleStock = async (id, inStock) => {
//         try {
//             const { data } = await axios.post('/api/product/stock', { id, inStock });
//             if (data.success) {
//                 fetchProducts();
//                 toast.success(data.message)
//             } else {
//                 toast.error(data.message)
//             }
//         } catch (error) {
//             toast.error(error.message)
//         }
//     }

//     const toggleBestSeller = async (id, isBestSeller) => {
//         try {
//             const { data } = await axios.post('/api/product/bestseller', { id, isBestSeller });
//             if (data.success) {
//                 fetchProducts();
//                 toast.success(data.message)
//             } else {
//                 toast.error(data.message)
//             }
//         } catch (error) {
//             toast.error(error.message)
//         }
//     }

//     const startEdit = (product) => {
//         setEditingProduct(product.id)
//         setEditForm({
//             name: product.name,
//             weight: product.weight,
//             price: product.price,
//             offerPrice: product.offerPrice,
//             category: product.category,
//             description: product.description || []
//         })
//         setNewImages([])
//     }

//     const cancelEdit = () => {
//         setEditingProduct(null)
//         setEditForm({
//             name: '',
//             weight: '',
//             price: '',
//             offerPrice: '',
//             category: '',
//             description: []
//         })
//         setNewImages([])
//     }

//     const handleImageChange = (e) => {
//         const files = Array.from(e.target.files)
//         setNewImages(files)
//     }

//     const updateProduct = async () => {
//         try {
//             const formData = new FormData()

//             // Add product data
//             formData.append('productData', JSON.stringify({
//                 id: editingProduct,
//                 ...editForm
//             }))

//             // Add new images if any
//             newImages.forEach(image => {
//                 formData.append('images', image)
//             })

//             const { data } = await axios.post('/api/product/update', formData, {
//                 headers: {
//                     'Content-Type': 'multipart/form-data'
//                 }
//             })

//             if (data.success) {
//                 fetchProducts()
//                 toast.success(data.message)
//                 cancelEdit()
//             } else {
//                 toast.error(data.message)
//             }
//         } catch (error) {
//             toast.error(error.response?.data?.message || error.message)
//         }
//     }

//     const handleDescriptionChange = (index, value) => {
//         const newDescription = [...editForm.description]
//         newDescription[index] = value
//         setEditForm({ ...editForm, description: newDescription })
//     }

//     const addDescriptionPoint = () => {
//         setEditForm({
//             ...editForm,
//             description: [...editForm.description, '']
//         })
//     }

//     const removeDescriptionPoint = (index) => {
//         const newDescription = editForm.description.filter((_, i) => i !== index)
//         setEditForm({ ...editForm, description: newDescription })
//     }

//     return (
//         // <div className="no-scrollbar flex-1 h-[95vh] overflow-y-scroll flex flex-col justify-between">
//          <div style={{ maxHeight: 'none', overflow: 'visible' }}
//                 className='bg-white px-8 py-8 borser rounded w-full max-w-4xl'>

//             <div className="w-full md:p-10 p-4">
//                 <h2 className="pb-4 text-lg font-medium">All Products</h2>
//                 <div className="flex flex-col items-center max-w-6xl w-full overflow-hidden rounded-md bg-white border border-gray-500/20">
//                     <table className="md:table-auto table-fixed w-full overflow-hidden">
//                         <thead className="text-gray-900 text-sm text-left">
//                             <tr>
//                                 <th className="px-4 py-3 font-semibold truncate">Product</th>
//                                 <th className="px-4 py-3 font-semibold truncate">Category</th>
//                                 <th className="px-4 py-3 font-semibold truncate">Weight</th>
//                                 <th className="px-4 py-3 font-semibold truncate hidden md:block">Selling Price</th>
//                                 <th className="px-4 py-3 font-semibold truncate">In Stock</th>
//                                 <th className="px-4 py-3 font-semibold truncate">Best Seller</th>
//                                 <th className="px-4 py-3 font-semibold truncate">Actions</th>
//                             </tr>
//                         </thead>
//                         <tbody className="text-sm text-gray-500">
//                             {products.map((product) => (
//                                 <React.Fragment key={product.id}>
//                                     <tr className="border-t border-gray-500/20">
//                                         <td className="md:px-4 pl-2 md:pl-4 py-3 flex items-center space-x-3 truncate">
//                                             <div className="border border-gray-300 rounded p-2">
//                                                 <img src={product.images?.[0]} alt="Product" className="w-16" />
//                                             </div>
//                                             <span className="truncate max-sm:hidden w-full">{product.name}</span>
//                                         </td>
//                                         <td className="px-4 py-3">{product.category}</td>
//                                         <td className="px-4 py-3 font-medium text-gray-700">{product.weight || 'N/A'}</td>
//                                         <td className="px-4 py-3 max-sm:hidden">{currency}{product.offerPrice}</td>
//                                         <td className="px-4 py-3">
//                                             <label className="relative inline-flex items-center cursor-pointer text-gray-900 gap-3">
//                                                 <input
//                                                     onClick={() => toggleStock(product.id, !product.inStock)}
//                                                     checked={product.inStock}
//                                                     type="checkbox"
//                                                     className="sr-only peer"
//                                                 />
//                                                 <div className="w-12 h-7 bg-slate-300 rounded-full peer peer-checked:bg-blue-600 transition-colors duration-200"></div>
//                                                 <span className="dot absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5"></span>
//                                             </label>
//                                         </td>
//                                         <td className="px-4 py-3">
//                                             <label className="relative inline-flex items-center cursor-pointer text-gray-900 gap-3">
//                                                 <input
//                                                     onClick={() => toggleBestSeller(product.id, !product.isBestSeller)}
//                                                     checked={product.isBestSeller || false}
//                                                     type="checkbox"
//                                                     className="sr-only peer"
//                                                 />
//                                                 <div className="w-12 h-7 bg-slate-300 rounded-full peer peer-checked:bg-yellow-500 transition-colors duration-200"></div>
//                                                 <span className="dot absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5"></span>
//                                             </label>
//                                         </td>
//                                         <td className="px-4 py-3">
//                                             <button
//                                                 onClick={() => startEdit(product)}
//                                                 className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs font-medium transition-colors"
//                                             >
//                                                 Edit
//                                             </button>
//                                         </td>
//                                     </tr>

//                                     {/* Edit Form Row */}
//                                     {editingProduct === product.id && (
//                                         <tr className="border-t border-gray-500/20 bg-gray-50">
//                                             <td colSpan="7" className="px-4 py-6">
//                                                 <div className="max-w-4xl mx-auto">
//                                                     <h3 className="text-lg font-semibold mb-4 text-gray-800">Edit Product</h3>

//                                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
//                                                         {/* Product Name */}
//                                                         <div>
//                                                             <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
//                                                             <input
//                                                                 type="text"
//                                                                 value={editForm.name}
//                                                                 onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
//                                                                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                                                             />
//                                                         </div>

//                                                         {/* Category */}
//                                                         <div>
//                                                             <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
//                                                             <select
//                                                                 value={editForm.category}
//                                                                 onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
//                                                                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                                                             >
//                                                                 {getAvailableCategories().map(cat => (
//                                                                     <option key={cat} value={cat}>{cat}</option>
//                                                                 ))}
//                                                             </select>
//                                                         </div>

//                                                         {/* Weight */}
//                                                         <div>
//                                                             <label className="block text-sm font-medium text-gray-700 mb-1">Weight</label>
//                                                             <input
//                                                                 type="text"
//                                                                 value={editForm.weight}
//                                                                 onChange={(e) => setEditForm({ ...editForm, weight: e.target.value })}
//                                                                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                                                             />
//                                                         </div>

//                                                         {/* Price */}
//                                                         <div>
//                                                             <label className="block text-sm font-medium text-gray-700 mb-1">Original Price</label>
//                                                             <input
//                                                                 type="number"
//                                                                 value={editForm.price}
//                                                                 onChange={(e) => setEditForm({ ...editForm, price: Number(e.target.value) })}
//                                                                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                                                             />
//                                                         </div>

//                                                         {/* Offer Price */}
//                                                         <div>
//                                                             <label className="block text-sm font-medium text-gray-700 mb-1">Offer Price</label>
//                                                             <input
//                                                                 type="number"
//                                                                 value={editForm.offerPrice}
//                                                                 onChange={(e) => setEditForm({ ...editForm, offerPrice: Number(e.target.value) })}
//                                                                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                                                             />
//                                                         </div>

//                                                         {/* Images */}
//                                                         <div>
//                                                             <label className="block text-sm font-medium text-gray-700 mb-1">Update Images (Optional)</label>
//                                                             <input
//                                                                 type="file"
//                                                                 multiple
//                                                                 accept="image/*"
//                                                                 onChange={handleImageChange}
//                                                                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                                                             />
//                                                         </div>
//                                                     </div>

//                                                     {/* Description */}
//                                                     <div className="mb-4">
//                                                         <label className="block text-sm font-medium text-gray-700 mb-2">Description Points</label>
//                                                         {editForm.description.map((desc, index) => (
//                                                             <div key={index} className="flex gap-2 mb-2">
//                                                                 <input
//                                                                     type="text"
//                                                                     value={desc}
//                                                                     onChange={(e) => handleDescriptionChange(index, e.target.value)}
//                                                                     className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                                                                     placeholder={`Description point ${index + 1}`}
//                                                                 />
//                                                                 <button
//                                                                     type="button"
//                                                                     onClick={() => removeDescriptionPoint(index)}
//                                                                     className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-md text-sm"
//                                                                 >
//                                                                     Remove
//                                                                 </button>
//                                                             </div>
//                                                         ))}
//                                                         <button
//                                                             type="button"
//                                                             onClick={addDescriptionPoint}
//                                                             className="bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-md text-sm"
//                                                         >
//                                                             Add Description Point
//                                                         </button>
//                                                     </div>

//                                                     {/* Action Buttons */}
//                                                     <div className="flex gap-3">
//                                                         <button
//                                                             onClick={updateProduct}
//                                                             className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md font-medium transition-colors"
//                                                         >
//                                                             Update Product
//                                                         </button>
//                                                         <button
//                                                             onClick={cancelEdit}
//                                                             className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-md font-medium transition-colors"
//                                                         >
//                                                             Cancel
//                                                         </button>
//                                                     </div>
//                                                 </div>
//                                             </td>
//                                         </tr>
//                                     )}
//                                 </React.Fragment>
//                             ))}
//                         </tbody>
//                     </table>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default ProductList
import React, { useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const ProductList = () => {
    // Table state is local because edit interactions are page-scoped and transient.
    const { products, currency, axios, fetchProducts ,backendUrl,sellerToken } = useAppContext()
    const [editingProduct, setEditingProduct] = useState(null)
    const [editForm, setEditForm] = useState({
        name: '',
        weight: '',
        price: '',
        offerPrice: '',
        category: '',
        description: '' 
    })
    const [newImages, setNewImages] = useState([])

    const getAvailableCategories = () => {
        const uniqueCategories = [...new Set(products.map(product => product.category))]
        return uniqueCategories.sort()
    }

    const toggleStock = async (id, inStock) => {
        try {
            const { data } = await axios.post(backendUrl + '/api/product/stock', { id, inStock },{ headers: { Authorization: `Bearer ${sellerToken}` } }
            )
            if (data.success) {
                fetchProducts();
                toast.success(data.message)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    const toggleBestSeller = async (id, isBestSeller) => {
        try {
            const { data } = await axios.post(backendUrl + '/api/product/bestseller', { id, bestSeller:isBestSeller },{ headers: { Authorization: `Bearer ${sellerToken}` } })
            if (data.success) {
                fetchProducts();
                toast.success(data.message)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    const startEdit = (product) => {
        setEditingProduct(product.id)
        setEditForm({
            name: product.name,
            weight: product.weight,
            price: product.price,
            offerPrice: product.offerPrice,
            category: product.category,
            description: product.description || '' // FIX: Fallback to string
        })
        setNewImages([])
    }

    const cancelEdit = () => {
        setEditingProduct(null)
        setEditForm({
            name: '',
            weight: '',
            price: '',
            offerPrice: '',
            category: '',
            description: '' // FIX: reset to string
        })
        setNewImages([])
    }

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files)
        setNewImages(files)
    }

    const updateProduct = async () => {
        try {
            const formData = new FormData()

            // Serialize editable fields once to keep backend contract explicit.
            formData.append('productData', JSON.stringify({
                id: editingProduct,
                ...editForm,
                description: editForm.description.trim() // Make sure string is clean
            }))

            newImages.forEach(image => {
                formData.append('images', image)
            })

            const { data } = await axios.post(backendUrl + '/api/product/update', formData, {
                headers: {
                        Authorization: `Bearer ${sellerToken}`,
                    'Content-Type': 'multipart/form-data'
                }
            })

            if (data.success) {
                fetchProducts()
                toast.success(data.message)
                cancelEdit()
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        }
    }

    return (
        <div style={{ maxHeight: 'none', overflow: 'visible' }}
            className='bg-white px-8 py-8 borser rounded w-full max-w-4xl'>

            <div className="w-full md:p-10 p-4">
                <h2 className="pb-4 text-lg font-medium">All Products</h2>
                <div className="flex flex-col items-center max-w-6xl w-full overflow-hidden rounded-md bg-white border border-gray-500/20">
                    <table className="md:table-auto table-fixed w-full overflow-hidden">
                        <thead className="text-gray-900 text-sm text-left">
                            <tr>
                                <th className="px-4 py-3 font-semibold truncate">Product</th>
                                <th className="px-4 py-3 font-semibold truncate">Category</th>
                                <th className="px-4 py-3 font-semibold truncate">Weight</th>
                                <th className="px-4 py-3 font-semibold truncate hidden md:block">Selling Price</th>
                                <th className="px-4 py-3 font-semibold truncate">In Stock</th>
                                <th className="px-4 py-3 font-semibold truncate">Best Seller</th>
                                <th className="px-4 py-3 font-semibold truncate">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm text-gray-500">
                            {products.map((product) => (
                                <React.Fragment key={product.id}>
                                    <tr className="border-t border-gray-500/20">
                                        <td className="md:px-4 pl-2 md:pl-4 py-3 flex items-center space-x-3 truncate">
                                            <div className="border border-gray-300 rounded p-2">
                                                <img src={product.images?.[0]} alt="Product" className="w-16" />
                                            </div>
                                            <span className="truncate max-sm:hidden w-full">{product.name}</span>
                                        </td>
                                        <td className="px-4 py-3">{product.category}</td>
                                        <td className="px-4 py-3 font-medium text-gray-700">{product.weight || 'N/A'}</td>
                                        <td className="px-4 py-3 max-sm:hidden">{currency}{product.offerPrice}</td>
                                        <td className="px-4 py-3">
                                            <label className="relative inline-flex items-center cursor-pointer text-gray-900 gap-3">
                                                <input
                                                    onChange={() => toggleStock(product.id, !product.inStock)}
                                                    checked={!!product.inStock}
                                                    type="checkbox"
                                                    className="sr-only peer"
                                                />
                                                <div className="w-12 h-7 bg-slate-300 rounded-full peer peer-checked:bg-blue-600 transition-colors duration-200"></div>
                                                <span className="dot absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5"></span>
                                            </label>
                                        </td>
                                        <td className="px-4 py-3">
                                            <label className="relative inline-flex items-center cursor-pointer text-gray-900 gap-3">
                                                <input
                                                    onChange={() => toggleBestSeller(product.id, !product.bestSeller)}
                                                    checked={!!product.bestSeller || false}
                                                    type="checkbox"
                                                    className="sr-only peer"
                                                />
                                                <div className="w-12 h-7 bg-slate-300 rounded-full peer peer-checked:bg-yellow-500 transition-colors duration-200"></div>
                                                <span className="dot absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5"></span>
                                            </label>
                                        </td>
                                        <td className="px-4 py-3">
                                            <button
                                                onClick={() => startEdit(product)}
                                                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs font-medium transition-colors"
                                            >
                                                Edit
                                            </button>
                                        </td>
                                    </tr>

                                    {/* Edit Form Row */}
                                    {editingProduct === product.id && (
                                        <tr className="border-t border-gray-500/20 bg-gray-50">
                                            <td colSpan="7" className="px-4 py-6">
                                                <div className="max-w-4xl mx-auto">
                                                    <h3 className="text-lg font-semibold mb-4 text-gray-800">Edit Product</h3>

                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                                        {/* Product Name */}
                                                        <div>
                                                            <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                                                            <input
                                                                type="text"
                                                                value={editForm.name}
                                                                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                            />
                                                        </div>

                                                        {/* Category */}
                                                        <div>
                                                            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                                            <select
                                                                value={editForm.category}
                                                                onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                            >
                                                                {getAvailableCategories().map(cat => (
                                                                    <option key={cat} value={cat}>{cat}</option>
                                                                ))}
                                                            </select>
                                                        </div>

                                                        {/* Weight */}
                                                        <div>
                                                            <label className="block text-sm font-medium text-gray-700 mb-1">Weight</label>
                                                            <input
                                                                type="text"
                                                                value={editForm.weight}
                                                                onChange={(e) => setEditForm({ ...editForm, weight: e.target.value })}
                                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                            />
                                                        </div>

                                                        {/* Price */}
                                                        <div>
                                                            <label className="block text-sm font-medium text-gray-700 mb-1">Original Price</label>
                                                            <input
                                                                type="number"
                                                                value={editForm.price}
                                                                onChange={(e) => setEditForm({ ...editForm, price: Number(e.target.value) })}
                                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                            />
                                                        </div>

                                                        {/* Offer Price */}
                                                        <div>
                                                            <label className="block text-sm font-medium text-gray-700 mb-1">Offer Price</label>
                                                            <input
                                                                type="number"
                                                                value={editForm.offerPrice}
                                                                onChange={(e) => setEditForm({ ...editForm, offerPrice: Number(e.target.value) })}
                                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                            />
                                                        </div>

                                                        {/* Images */}
                                                        <div>
                                                            <label className="block text-sm font-medium text-gray-700 mb-1">Update Images (Optional)</label>
                                                            <input
                                                                type="file"
                                                                multiple
                                                                accept="image/*"
                                                                onChange={handleImageChange}
                                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                            />
                                                        </div>
                                                    </div>

                                                    {/* FIX: Replaced dynamic points with a standard Textarea for the string */}
                                                    <div className="mb-4">
                                                        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                                                        <textarea
                                                            value={editForm.description}
                                                            onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                                                            rows={4}
                                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                                                            placeholder="Enter product description..."
                                                        ></textarea>
                                                    </div>

                                                    {/* Action Buttons */}
                                                    <div className="flex gap-3">
                                                        <button
                                                            onClick={updateProduct}
                                                            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md font-medium transition-colors"
                                                        >
                                                            Update Product
                                                        </button>
                                                        <button
                                                            onClick={cancelEdit}
                                                            className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-md font-medium transition-colors"
                                                        >
                                                            Cancel
                                                        </button>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default ProductList
