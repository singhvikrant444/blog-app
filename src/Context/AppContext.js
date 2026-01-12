import { createContext, useState, useCallback } from "react";
import { baseUrl } from "../baseUrl";

export const AppContext = createContext();

export default function AppContextProvider({ children }) {
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(null);

  const fetchBlogPosts = useCallback(async (page = 1) => {
    setLoading(true);
    const url = `${baseUrl}?page=${page}`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

    try {
      const result = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);
      const data = await result.json();

      setPage(data.page);
      setPosts(data.posts || []);
      setTotalPages(data.totalPages);
    } catch (error) {
      clearTimeout(timeoutId);
      console.error("Fetching Error:", error);
      setPage(1);
      setPosts([]);
      setTotalPages(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const handlePageChange = useCallback((newPage) => {
  if (newPage < 1 || newPage > totalPages) return;

  setPage(newPage);          
  fetchBlogPosts(newPage);
}, [fetchBlogPosts, totalPages]);

  const value = {
    posts,
    loading,
    page,
    totalPages,
    fetchBlogPosts,
    handlePageChange,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}
