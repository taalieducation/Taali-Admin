import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Custom hook to track route changes and store the current path in sessionStorage
 * This helps preserve the route when the page is reloaded
 */
const useRouteTracker = () => {
  const location = useLocation();
  
  useEffect(() => {
    // Don't store login or root paths
    if (location.pathname !== '/' && location.pathname !== '/login') {
      sessionStorage.setItem('redirectPath', location.pathname);
    }
  }, [location.pathname]);
};

export default useRouteTracker;