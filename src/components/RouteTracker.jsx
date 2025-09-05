import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

/**
 * Component that tracks route changes
 * This is a placeholder component that can be used for analytics or other tracking purposes
 */
const RouteTracker = () => {
  const location = useLocation();
  
  // You can add route tracking logic here if needed in the future
  useEffect(() => {
    // Example: track page views for analytics
    console.log('Route changed:', location.pathname);
  }, [location.pathname]);

  // This component doesn't render anything
  return null;
};

export default RouteTracker;