import React from "react";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const ProductCard = ({ product, isPreview = false }) => {
  // Card supports both storefront and admin preview to avoid duplicated UI markup.
  const { currency, addToCart, removeFromCart, cartItems, navigate } = useAppContext();

  return product && (
    <div
      // Navigate to product detail page if not in preview mode
      onClick={() => {
        if (!isPreview) {
          navigate(`/products/${product.category.toLowerCase()}/${product.id}`);
          scrollTo(0, 0);
        }
      }}
      className={`border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 bg-white flex flex-col overflow-hidden h-[310px] w-full max-w-[280px] mx-auto relative ${!product.inStock ? 'opacity-60' : ''}`}
    >
      {/* Out of Stock Badge */}
      {!product.inStock && (
        <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded z-10">
          Out of Stock
        </div>
      )}

      {/* Product Image - Fixed Height Container */}
      <div className="group cursor-pointer flex items-center justify-center bg-gray-50 h-[130px] w-full overflow-hidden relative">
        <img
          className="group-hover:scale-105 transition-transform duration-300 w-full h-full object-cover"
          src={product.images?.[0]}
          alt={product.name}
        />
      </div>

      {/* Product Info Section - Fixed Height */}
      <div className="p-2.5 flex flex-col justify-between h-[180px]">
        {/* Top Section */}
        <div className="flex-grow">
          <div className="text-gray-500 text-xs uppercase tracking-wide mb-1 font-medium">
            {product.category || "Preview"}
          </div>
          
          <h3 className="text-gray-800 font-semibold text-sm leading-tight mb-1 h-[32px] overflow-hidden line-clamp-2">
            {product.name || "Preview Name"}
          </h3>

          {/* Product Weight - New Addition */}
          <div className="text-gray-600 text-xs mb-1 font-medium">
            {product.weight || "1 kg"}
          </div>

          {/* Static 4-star rating display */}
          <div className="flex items-center gap-1 mb-1">
            {Array(5).fill("").map((_, i) => (
              <img
                key={i}
                className="w-3 h-3"
                src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                alt=""
              />
            ))}
            <span className="text-xs text-gray-500 ml-1">(4.0)</span>
          </div>
        </div>

        {/* Bottom Section - Price and Cart */}
        <div className="mt-auto">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-base font-bold text-primary">
              {currency}{product.offerPrice || "0"}
            </span>
            <span className="text-sm text-gray-500 line-through">
              {currency}{product.price || "0"}
            </span>
          </div>

          {/* Render cart buttons only if not in preview mode and product is in stock */}
          {!isPreview && product.inStock && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full"
            >
              {!cartItems[product.id] ? (
                // Single CTA keeps first interaction simple; controls expand only after item is in cart.
                <button
                  className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dull text-white py-1.5 px-3 rounded-md cursor-pointer transition-colors duration-200 font-medium text-sm h-[32px]"
                  onClick={() => addToCart(product.id)}
                >
                  <img src={assets.cart_icon} alt="cart_icon" className="w-4 h-4 filter brightness-0 invert" />
                  Add to Cart
                </button>
              ) : (
                // Quantity control UI when item is already in cart
                <div className="w-full flex items-center bg-primary/10 border border-primary/30 rounded-md overflow-hidden h-[32px]">
                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="flex-1 h-full hover:bg-primary/20 transition-colors duration-200 text-primary font-bold text-lg flex items-center justify-center"
                  >
                    −
                  </button>
                  <div className="px-2 bg-white text-primary font-semibold min-w-[2rem] text-center h-full flex items-center justify-center border-x border-primary/30 text-sm">
                    {cartItems[product.id]}
                  </div>
                  <button
                    onClick={() => addToCart(product.id)}
                    className="flex-1 h-full hover:bg-primary/20 transition-colors duration-200 text-primary font-bold text-lg flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;



