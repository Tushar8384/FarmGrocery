import { createContext, useEffect, useState, useContext } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();

export const useAppContext = () => {
  return useContext(AppContext);
};

const AppContextProvider = (props) => {
  // Keep static commerce config here so pricing rules stay consistent across pages.
  const currency = "₹";
  const delivery_charge = 10;
  const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:8080";

  const navigate = useNavigate();

  // Auth State
  const [token, setToken] = useState(sessionStorage.getItem("token") || "");
  const [user, setUser] = useState(null);

  // CHANGED: Use sessionStorage for seller token
  const [sellerToken, setSellerToken] = useState(sessionStorage.getItem("sellerToken") || "");
  const [seller, setSeller] = useState(null);

  // App State
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [cartItems, setCartItems] = useState({});
  const [searchQuery, setSearchQuery] = useState("");

  // 1. Fetch Products (Public)
  const getProducts = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/product/list");
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  // 2. Fetch User Profile
  const fetchUser = async (userToken) => {
    if (!userToken) return;
    try {
      const { data } = await axios.get(backendUrl + "/api/user/is-auth", {
        headers: { Authorization: `Bearer ${userToken}` },
      });
      if (data.success) {
        setUser(data.user);
      } else {
        logoutUser(false);
      }
    } catch (error) {
      console.error("User auth check failed:", error);
      if (error.response && (error.response.status === 403 || error.response.status === 401)) {
        logoutUser(false);
      }
    }
  };

  // 3. Fetch Seller Profile
  const fetchSeller = async (sToken) => {
    if (!sToken) return;
    try {
      const { data } = await axios.get(backendUrl + "/api/seller/is-auth", {
        headers: { Authorization: `Bearer ${sToken}` },
      });
      if (data.success) {
        setSeller(data.seller);
      } else {
        logoutSeller(false);
      }
    } catch (error) {
      console.error("Seller auth check failed:", error);
      if (error.response && (error.response.status === 403 || error.response.status === 401)) {
        logoutSeller(false);
      }
    }
  };

  // 4. Logout User
  const logoutUser = (shouldNavigate = true) => {
    sessionStorage.removeItem("token");
    setToken("");
    setUser(null);
    delete axios.defaults.headers.common['Authorization'];
    if (shouldNavigate) {
      navigate("/login");
      toast.success("Logged out successfully");
    }
  };

  // 5. Logout Seller
  const logoutSeller = (shouldNavigate = true) => {
    sessionStorage.removeItem("sellerToken");
    setSellerToken("");
    setSeller(null);
    if (shouldNavigate) {
      navigate("/");
      toast.success("Seller logged out");
    }
  };

  // 6. Cart Functions
  const addToCart = async (itemId) => {
    let cartData = structuredClone(cartItems);
    if (cartData[itemId]) {
      cartData[itemId] += 1;
    } else {
      cartData[itemId] = 1;
    }
    setCartItems(cartData);
  };

  const removeFromCart = async (itemId) => {
    let cartData = structuredClone(cartItems);
    if (cartData[itemId] > 0) {
      cartData[itemId] -= 1;
      if (cartData[itemId] === 0) {
        delete cartData[itemId];
      }
    }
    setCartItems(cartData);
  };

  const getCartCount = () => {
    let totalCount = 0;
    for (const items in cartItems) {
      if (cartItems[items] > 0) {
        totalCount += cartItems[items];
      }
    }
    return totalCount;
  };

  const getCartAmount = () => {
    // Compute from canonical `products` data to avoid trusting stale cart payloads.
    let total = 0;
    for (const itemId in cartItems) {
      const product = products.find((p) => String(p.id) === String(itemId));
      if (product) {
        total += (product.offerPrice || 0) * cartItems[itemId];
      }
    }
    return total;
  };


  // 7. Initialize App
  useEffect(() => {
    const initializeApp = async () => {
      setIsLoading(true);
      try {
        await getProducts();

        const storedUserToken = sessionStorage.getItem("token");
        if (storedUserToken) {
          setToken(storedUserToken);
          await fetchUser(storedUserToken);
        }

        // CHANGED: Check sessionStorage for seller
        const storedSellerToken = sessionStorage.getItem("sellerToken");
        if (storedSellerToken) {
          setSellerToken(storedSellerToken);
          await fetchSeller(storedSellerToken);
        }

      } catch (error) {
        console.error("App initialization error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeApp();
  }, []);

  // Sync Token to SessionStorage (User)
  useEffect(() => {
    if (token) {
      sessionStorage.setItem("token", token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      sessionStorage.removeItem("token");
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [token]);


  // CHANGED: Sync SellerToken to SessionStorage
  useEffect(() => {
    if (sellerToken) {
      sessionStorage.setItem("sellerToken", sellerToken);
    } else {
      sessionStorage.removeItem("sellerToken");
    }
  }, [sellerToken]);

  const isSeller = !!sellerToken;

  const value = {
    products,
    currency,
    delivery_charge,
    backendUrl,
    token,
    setToken,
    user,
    setUser,
    sellerToken,
    setSellerToken,
    seller,
    setSeller,
    isSeller,
    fetchUser,
    fetchSeller,
    logoutUser,
    logoutSeller,
    isLoading,
    getProducts,
    fetchProducts: getProducts,
    showUserLogin,
    setShowUserLogin,
    searchQuery,
    setSearchQuery,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getCartCount,
    getCartAmount,
    navigate,
    axios
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
