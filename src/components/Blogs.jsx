import { useContext } from "react";
import { AppContext } from "../Context/AppContext";
import Spinner from "./Spinner";

function Blogs() {
  const { posts, loading } = useContext(AppContext);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 md:px-8 py-8">
      {loading ? (
        <Spinner />
      ) : posts.length === 0 ? (
        <p className="text-center text-gray-500">No Post Found</p>
      ) : (
        posts.map((post) => (
          <div key={post.id} className="mb-8 p-4 border border-gray-200 rounded-lg shadow-sm">
            <p className="text-xl md:text-2xl font-semibold mb-2">{post.title}</p>

            <p className="text-sm text-gray-600 mb-2">
              By <span className="font-medium">{post.author}</span> on{" "}
              <span className="font-medium">{post.category}</span>
            </p>

            <p className="text-sm text-gray-500 mb-4">Posted on {post.date}</p>
            <p className="text-base leading-relaxed mb-4">{post.content}</p>

            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag, index) => (
                <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">#{tag}</span>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Blogs;
