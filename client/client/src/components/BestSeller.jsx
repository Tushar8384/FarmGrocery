import React from 'react'
import ProductCard from './ProductCard'
import { useAppContext } from '../context/AppContext';

const BestSeller = () => {
    const { products } = useAppContext();
    
    // Derive featured subset once per render so mapping logic stays clean in JSX.
    const bestSellerProducts = products.filter((product) => product.bestSeller);
    
    return (
        <div className='mt-16'>
            <p className='text-2xl md:text-3xl font-medium'>Best Sellers</p>
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 lg:grid-cols-5 mt-6'>
                {bestSellerProducts.slice(0, 8).map((product, index) => (
                    <ProductCard key={product.id || index} product={product}/>
                ))}
            </div>
            {bestSellerProducts.length === 0 && (
                <p className="text-center text-gray-500 mt-8">No best sellers available.</p>
            )}
        </div>
    )
}

export default BestSeller
