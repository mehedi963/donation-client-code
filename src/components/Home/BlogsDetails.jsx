import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import { ThemeContext } from '../../context/ThemeContext';
import { motion } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';

const BlogsDetails = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const axiosSecure = useAxiosSecure();
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();

  useEffect(() => {
    axiosSecure.get(`/blog/${id}`)
      .then(res => setBlog(res.data))
      .catch(err => console.error(err));

    axiosSecure.get(`/blog`)
      .then(res => {
        const filtered = res.data.filter(b => b._id !== id).slice(0, 3);
        setRelatedBlogs(filtered);
      })
      .catch(err => console.error(err));
  }, [id, axiosSecure]);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  if (!blog) {
    return <p className="text-center text-gray-500">Loading...</p>;
  }

  return (
    <div className={`${theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'} min-h-screen transition-colors duration-500`}>
      
      {/* Hero Banner */}
      <div className="relative h-[300px] md:h-[400px] w-full flex items-center justify-center">
        <img 
          src={blog.thumbnail} 
          alt={blog.title} 
          className="absolute inset-0 w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-3xl md:text-5xl font-bold text-white text-center px-4"
        >
          {blog.title}
        </motion.h1>
      </div>

      {/* Blog Content */}
      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg 
            bg-blue-600 text-white font-medium shadow hover:bg-blue-700 
            transition dark:bg-blue-500 dark:hover:bg-blue-600"
        >
          ← Back
        </button>

        <motion.div 
          data-aos="fade-up"
          className={`rounded-2xl p-6 shadow-lg backdrop-blur-lg bg-opacity-70 
            ${theme === 'dark' ? 'bg-gray-800/70 border border-gray-700' : 'bg-white/70 border border-gray-200'}
          `}
        >
          <p className="text-sm text-gray-400 mb-4">
            📅 Published on: {new Date(blog.createdAt).toLocaleDateString()}
          </p>
          <div 
            className="prose prose-lg max-w-none 
            prose-headings:mb-4 prose-p:mb-4 prose-img:rounded-lg
            dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
        </motion.div>
      </div>

      {/* Related Blogs */}
      {relatedBlogs.length > 0 && (
        <div className="max-w-6xl mx-auto px-4 pb-16">
          <h2 className="text-2xl font-bold mb-6 text-center">✨ Related Blogs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedBlogs.map(rBlog => (
              <motion.div
                key={rBlog._id}
                whileHover={{ scale: 1.03 }}
                className={`rounded-xl overflow-hidden shadow-md transition-all 
                  ${theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}
                `}
              >
                <img 
                  src={rBlog.thumbnail} 
                  alt={rBlog.title} 
                  className="w-full h-40 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2 line-clamp-2">{rBlog.title}</h3>
                  <p 
                    className="text-sm text-gray-500 line-clamp-3 dark:text-gray-400 mb-3"
                    dangerouslySetInnerHTML={{ __html: rBlog.content }}
                  />
                  <Link 
                    to={`/blogs/${rBlog._id}`} 
                    className="text-blue-600 dark:text-blue-400 font-medium"
                  >
                    Read more →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogsDetails;
