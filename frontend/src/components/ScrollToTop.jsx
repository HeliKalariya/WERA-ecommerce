import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const location = useLocation(); // Get the current location

  useEffect(() => {
    // Scroll to top whenever location changes
    window.scrollTo(0, 0);
  }, [location]); // Dependency array ensures the effect runs when the route changes

  return null; // This component does not render anything
};

export default ScrollToTop;
