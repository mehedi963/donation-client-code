import React, { useEffect, useState, useContext } from 'react';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import { NavLink } from 'react-router-dom';
import { ThemeContext } from '../../context/ThemeContext';
import { motion } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Typewriter from 'typewriter-effect';

const Blogs = () => {
    const [blogs, setBlogs] = useState([]);
    const axiosSecure = useAxiosSecure();
    const { theme } = useContext(ThemeContext);

    useEffect(() => {
        axiosSecure.get('/blog')
            .then(res => setBlogs(res.data))
            .catch(err => console.error(err));
    }, [axiosSecure]);

    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    const cardClass = theme === 'dark'
        ? 'bg-gray-800 text-gray-100 border-gray-700 shadow-md'
        : 'bg-white text-gray-900 border-gray-200 shadow-lg';

    return (
        <div className={`${theme === 'dark' ? 'bg-gray-900' : 'bg-gradient-to-r from-red-50 via-white to-red-50'} min-h-screen py-12 transition-colors duration-500`}>
            <div className="max-w-6xl mx-auto px-4">
                {/* Heading with Typewriter */}
                <h2 className={`text-3xl md:text-4xl font-bold mb-12 text-center ${theme === 'dark' ? 'text-red-400' : 'text-red-600'}`}>
                    <Typewriter
                        options={{
                            strings: ['📰 Published Blogs', 'Check out our latest updates', 'Stay informed!'],
                            autoStart: true,
                            loop: true,
                            delay: 50,
                            deleteSpeed: 30,
                        }}
                    />
                </h2>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogs.map((blog, index) => (
                        <motion.div
                            key={blog._id}
                            data-aos="fade-up"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`${cardClass} rounded-2xl overflow-hidden transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300`}
                        >
                            <img
                                src={blog.thumbnail}
                                alt={blog.title}
                                className="w-full h-48 object-cover"
                            />
                            <div className="p-6 flex flex-col justify-between h-full">
                                <div>
                                    <h3 className="text-xl font-semibold mb-2">{blog.title}</h3>
                                    <p
                                        className="text-gray-400 dark:text-gray-300 text-sm mb-4 line-clamp-3"
                                        dangerouslySetInnerHTML={{ __html: blog.content }}
                                    />

                                {/* Read more button */}
                                <NavLink
                                    to={`/blogs/${blog._id}`}
                                    className={`mt-4 inline-block px-5 py-2 rounded-lg font-medium text-center transition
                                        ${theme === 'dark'
                                            ? 'bg-red-500 hover:bg-red-600 text-white'
                                            : 'bg-red-600 hover:bg-red-700 text-white'
                                        }`}
                                >
                                    Read more →
                                </NavLink>
                                </div>

                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Blogs;
