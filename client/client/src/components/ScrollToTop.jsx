import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, key } = useLocation(); 

  useEffect(() => {
    // Route-level scroll reset prevents deep-scroll carryover between pages.
    window.scrollTo(0, 0);
  }, [pathname, key]); 

  return null;
};

export default ScrollToTop;
