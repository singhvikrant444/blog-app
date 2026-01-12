import { useContext, useEffect } from "react";
import "./App.css";

import Header from "./components/Header";
import Blogs from "./components/Blogs";
import Pagination from "./components/Pagination";
import { AppContext } from "./Context/AppContext";

function App() {
  const { fetchBlogPosts } = useContext(AppContext);

  useEffect(() => {
    fetchBlogPosts();
  }, [fetchBlogPosts]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Blogs />
      <Pagination/>
      
    </div>
  );
}

export default App;
