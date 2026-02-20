import React, { useState } from 'react';
import { assets, categories } from '../../assets/assets';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';
import ProductCard from '../../components/ProductCard';

const AddProduct = () => {
  // Keep form state granular so each field can validate and reset independently.
  const [files, setFiles] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [offerPrice, setOfferPrice] = useState('');
  const [weight, setWeight] = useState('');

  const { backendUrl, axios, sellerToken } = useAppContext();

  const previewProduct = {
    id: "preview",
    name,
    description: description ? description.split('\n') : [], // Preview can still use array
    category: category || "Preview",
    price: price || 0,
    offerPrice: offerPrice || 0,
    weight: weight || "1 kg",
    images: [files[0] ? URL.createObjectURL(files[0]) : assets.upload_area],
    inStock: true
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (files.every(file => !file)) {
      toast.error("Please upload at least one product image.");
      return;
    }

    if (!weight.trim()) {
      toast.error("Please enter product weight.");
      return;
    }

    // FIX: Send description as string, parse prices as numbers
    const productData = {
      name,
      description: description.trim(), 
      category,
      price: Number(price),
      offerPrice: Number(offerPrice),
      weight 
    };

    const formData = new FormData();
    // Send product payload + binary files together to keep creation atomic on the backend.
    formData.append('productData', JSON.stringify(productData));
    for (let i = 0; i < files.length; i++) {
      if (files[i]) {
        formData.append('images', files[i]);
      }
    }

    try {
      const { data } = await axios.post(backendUrl + '/api/product/add', formData, {
        headers: {
          Authorization: `Bearer ${sellerToken}`
        }
      });

      if (data.success) {
        toast.success(data.message);
        setName('');
        setDescription('');
        setCategory('');
        setPrice('');
        setOfferPrice('');
        setWeight(''); 
        setFiles([]);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div style={{maxHeight: 'none', overflow:'visible'}} className='bg-white px-8 py-8 borser rounded w-full max-w-4xl'>
      <form onSubmit={onSubmitHandler} className="md:p-10 p-4 space-y-5 max-w-lg">
        
        {/* Product Image Upload Section */}
        <div>
          <p className="text-base font-medium">Product Image</p>
          <div className="flex flex-wrap items-center gap-3 mt-2">
            {Array(4).fill('').map((_, index) => (
              <div key={index} className="relative group">
                <label htmlFor={`image${index}`}>
                  <input
                    type="file"
                    id={`image${index}`}
                    accept=".jpg,.jpeg,.png"
                    hidden
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (!file) return;

                      const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
                      if (!validTypes.includes(file.type)) {
                        toast.error("Only JPG and PNG files are allowed.");
                        return;
                      }

                      const updatedFiles = [...files];
                      updatedFiles[index] = file;
                      setFiles(updatedFiles);
                    }}
                  />
                  <div className="w-24 h-24 border border-gray-300 rounded cursor-pointer overflow-hidden flex items-center justify-center bg-gray-50">
                    {files[index] ? (
                      <img
                        src={URL.createObjectURL(files[index])}
                        alt={`preview-${index}`}
                        className="w-full h-full object-cover transition group-hover:scale-105"
                      />
                    ) : (
                      <img className="w-10 opacity-50" src={assets.upload_area} alt="upload placeholder" />
                    )}
                  </div>
                </label>

                {files[index] && (
                  <button
                    type="button"
                    onClick={() => {
                      const updatedFiles = [...files];
                      updatedFiles[index] = null;
                      setFiles(updatedFiles);
                    }}
                    className="absolute top-0 right-0 p-1 bg-red-500 text-white rounded-full text-xs"
                    title="Remove"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Product Name */}
        <div className="flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium" htmlFor="product-name">Product Name</label>
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            id="product-name"
            type="text"
            placeholder="Type here"
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
            required
          />
        </div>

        {/* Product Description */}
        <div className="flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium" htmlFor="product-description">Product Description</label>
          <textarea
            onChange={(e) => setDescription(e.target.value)}
            value={description}
            id="product-description"
            rows={4}
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 resize-none"
            placeholder="Type here"
          ></textarea>
        </div>

        {/* Product Weight */}
        <div className="flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium" htmlFor="product-weight">Product Weight</label>
          <input
            onChange={(e) => setWeight(e.target.value)}
            value={weight}
            id="product-weight"
            type="text"
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
            required
          />
        </div>

        {/* Product Category */}
        <div className="w-full flex flex-col gap-1">
          <label className="text-base font-medium" htmlFor="category">Category</label>
          <select
            onChange={(e) => setCategory(e.target.value)}
            value={category}
            id="category"
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
          >
            <option value="">Select Category</option>
            {categories.map((item, index) => (
              <option key={index} value={item.path}>{item.path}</option>
            ))}
          </select>
        </div>

        {/* Product Pricing */}
        <div className="flex items-center gap-5 flex-wrap">
          <div className="flex-1 flex flex-col gap-1 w-32">
            <label className="text-base font-medium" htmlFor="product-price">Product Price</label>
            <input
              onChange={(e) => setPrice(e.target.value)}
              value={price}
              id="product-price"
              type="number"
              placeholder="0"
              className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
              required
            />
          </div>
          <div className="flex-1 flex flex-col gap-1 w-32">
            <label className="text-base font-medium" htmlFor="offer-price">Offer Price</label>
            <input
              onChange={(e) => setOfferPrice(e.target.value)}
              value={offerPrice}
              id="offer-price"
              type="number"
              placeholder="0"
              className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
              required
            />
          </div>
        </div>

        {/* Live Product Preview */}
        <div className="pt-6">
          <p className="text-lg font-semibold mb-3">Live Preview</p>
          <div className="max-w-[220px]">
            <ProductCard product={previewProduct} isPreview={true} />
          </div>
        </div>

        {/* Submit Button */}
        <button className="px-8 py-2.5 bg-primary text-white font-medium rounded cursor-pointer">
          ADD
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
