import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Link, useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import ProductCard from "../components/ProductCard";

const ProductDetails = () => {
  // Keep detail page resilient by deriving everything from route id + shared product cache.
  const { products, navigate, currency, addToCart, updateCartItem, removeFromCart, cartItems } = useAppContext();
  const { id } = useParams();
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [thumbnail, setThumbnail] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const product = products.find((item) => String(item.id) === String(id));

  useEffect(() => {
    if (products.length > 0 && product) {
      // Related products are intentionally same-category for predictable merchandising.
      let productsCopy = products.slice();
      productsCopy = productsCopy.filter((item) => product.category === item.category);
      setRelatedProducts(productsCopy.slice(0, 5));
    }
  }, [products, product]);

  useEffect(() => {
    setThumbnail(product?.images?.[0] || null);
  }, [product]);

  return product && (
    <div className="mt-12">
      <p>
        <Link to={"/"}>Home</Link> /
        <Link to={"/products"}> Products</Link> /
        <Link to={`/products/${product.category.toLowerCase()}`}> {product.category}</Link> /
        <span className="text-primary"> {product.name}</span>
      </p>

      {/* Main product section */}
      <div className="flex flex-col md:flex-row gap-16 mt-4">
        {/* Image thumbnails */}
        <div className="flex gap-3">
          <div className="flex flex-col gap-3">
            {product.images.map((image, index) => (
              <div
                key={index}
                onClick={() => setThumbnail(image)}
                className="border max-w-24 border-gray-500/30 rounded overflow-hidden cursor-pointer"
              >
                <img src={image} alt={`Thumbnail ${index + 1}`} />
              </div>
            ))}
          </div>

          {/* Main image */}
          <div className="border border-gray-500/30 max-w-100 rounded overflow-hidden">
            <img src={thumbnail} alt="Selected product" />
          </div>
        </div>

        {/* Product details */}
        <div className="text-sm w-full md:w-1/2">
          <h1 className="text-3xl font-medium">{product.name}</h1>

          {/* Product Weight */}
          <div className="text-gray-600 text-lg font-medium mt-2">
            Weight: {product.weight}
          </div>

          {/* Out of Stock Badge */}
          {!product.inStock && (
            <div className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded inline-block mt-2">
              Out of Stock
            </div>
          )}

          {/* rating */}
          <div className="flex items-center gap-0.5 mt-1">
            {Array(5).fill('').map((_, i) => (
              <img
                key={i}
                src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                alt=""
                className="md:w-4 w-3.5"
              />
            ))}
            <p className="text-base ml-2">(4)</p>
          </div>

          {/* Price section */}
          <div className="mt-6">
            <p className="text-gray-500/70 line-through">MRP: {currency}{product.price}</p>
            <p className="text-2xl font-medium">MRP: {currency}{product.offerPrice}</p>
            <span className="text-gray-500/70">(inclusive of all taxes)</span>
          </div>

          {/* Description */}
          <p className="text-base font-medium mt-6">About Product</p>
          {/* FIX: Render string safely instead of array mapping */}
          <div className="ml-4 mt-2 text-gray-500/70 whitespace-pre-line">
            {product.description}
          </div>

          {/* Action buttons */}
          {product.inStock ? (
            <div className="flex items-center mt-10 gap-4 text-base">
              <button
                onClick={() => addToCart(product.id)}
                className="w-full py-3.5 cursor-pointer font-medium bg-gray-100 text-gray-800/80 hover:bg-gray-200 transition"
              >
                Add to Cart
              </button>
              <button
                onClick={() => {
                  addToCart(product.id);
                  navigate("/cart");
                }}
                className="w-full py-3.5 cursor-pointer font-medium bg-primary text-white hover:bg-primary-dull transition"
              >
                Buy now
              </button>
            </div>
          ) : (
            <div className="mt-10">
              <div className="bg-red-600 text-white text-center py-3.5 rounded font-medium">
                Out of Stock
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      <div className="flex flex-col items-center mt-20">
        <div className="flex flex-col items-center w-max">
          <p className="text-3xl font-medium">Related Products</p>
          <div className="w-20 h-0.5 bg-primary rounded-full mt-2"></div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 lg:grid-cols-5 mt-6 w-full">
          {relatedProducts.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
        <button
          onClick={() => {
            navigate('/products');
            scrollTo(0, 0);
          }}
          className="mx-auto cursor-pointer px-12 my-16 py-2.5 border rounded text-primary hover:bg-primary/10 transition"
        >
          See more
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
