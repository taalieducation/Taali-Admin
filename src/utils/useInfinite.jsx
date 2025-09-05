import React, { useEffect, useRef, useState, useCallback } from "react";

const useInfinite = ({ url, initialPage = 0 }) => {
  const ref = useRef(null);
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const hasInitialized = useRef(false);
  const urlRef = useRef(url);

  // Reset when URL changes (different page/section)
  useEffect(() => {
    if (urlRef.current !== url) {
      urlRef.current = url;
      setData([]);
      setCompleted(false);
      setError(null);
      setLoading(false);
      setCurrentPage(initialPage);
      hasInitialized.current = false;
    }
  }, [url, initialPage]);

  // Memoize getData to prevent unnecessary re-renders
  const getData = useCallback(async (pageToFetch) => {
    if (loading || completed) return;

    setLoading(true);
    setError(null);

    try {
      const server = import.meta.env.VITE_SERVER;
      const authToken = localStorage.getItem("authorization");
      
      if (!authToken) {
        throw new Error("You are not logged in");
      }

      const fetchUrl = url.replace(":page", pageToFetch);
      const res = await fetch(fetchUrl, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${authToken}`,
        },
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const resData = await res.json();
      const newData = resData?.data || [];

      // Append new data to existing data
      setData(prevData => {
        // Avoid duplicates by checking IDs
        const existingIds = new Set(prevData.map(item => item._id));
        const uniqueNewData = newData.filter(item => !existingIds.has(item._id));
        return [...prevData, ...uniqueNewData];
      });

      // Update current page
      setCurrentPage(pageToFetch + 1);

      // Mark as completed if we got fewer items than expected (assuming 20 items per page)
      if (newData.length < 20) {
        setCompleted(true);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setError(error.message);
      setCompleted(true);
    } finally {
      setLoading(false);
    }
  }, [url, loading, completed]);

  // Initial load
  useEffect(() => {
    if (!hasInitialized.current) {
      hasInitialized.current = true;
      getData(currentPage);
    }
  }, [getData, currentPage]);

  useEffect(() => {
    const element = ref.current;
    if (!element || loading || completed) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !loading && !completed) {
            getData(currentPage);
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: "100px",
      }
    );

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [getData, currentPage, loading, completed]);

  // Function to reset the hook (useful for refresh)
  const reset = useCallback(() => {
    setData([]);
    setCompleted(false);
    setError(null);
    setLoading(false);
    setCurrentPage(initialPage);
    hasInitialized.current = false;
  }, [initialPage]);

  return {
    ref,
    loading,
    completed,
    data,
    error,
    reset,
    currentPage
  };
};

export default useInfinite;