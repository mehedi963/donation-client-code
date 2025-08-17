import React, { useState, useContext } from 'react';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import toast from 'react-hot-toast';
import { ThemeContext } from '../../context/ThemeContext';

const Contact = () => {
    const axiosSecure = useAxiosSecure();
    const { theme } = useContext(ThemeContext);

    const [formData, setFormData] = useState({ name: '', email: '', contact:'', message: '' });
    const [loading, setLoading] = useState(false);

    const handleChange = e => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async e => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message || !formData.contact) {
            return toast.error('Please fill in all fields');
        }
        try {
            setLoading(true);
            const res = await axiosSecure.post('/contact', formData);
            toast.success(res.data.message || 'Message sent!');
            setFormData({ name: '', email: '', message: '', contact:'' });
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    const bgClass = theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-white text-gray-900';
    const inputBgClass = theme === 'dark' ? 'bg-gray-800 text-gray-100 border-gray-700' : 'bg-white text-gray-900 border-gray-300';
    const btnClass = theme === 'dark' ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-red-600 hover:bg-red-700 text-white';

    return (
        <div className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-gradient-to-r from-red-50 via-white to-red-50'} min-h-screen flex items-center justify-center p-6`}>
            <section className={`max-w-3xl w-full shadow-xl rounded-3xl p-10 md:p-16 transition-colors duration-500 ${bgClass}`}>
                <h2 className={`text-3xl md:text-4xl font-bold mb-8 text-center text-red-600`}>Get In Touch</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div className="relative">
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className={`peer w-full rounded-xl px-4 py-3 border-2 focus:outline-none focus:border-red-500 transition ${inputBgClass}`}
                            placeholder=" "
                            required
                        />
                        <label className="absolute left-4 top-3 text-gray-400 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-2 peer-focus:text-red-500 peer-focus:text-sm font-medium transition-all">
                            Your Name
                        </label>
                    </div>

                    {/* Email */}
                    <div className="relative">
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`peer w-full rounded-xl px-4 py-3 border-2 focus:outline-none focus:border-red-500 transition ${inputBgClass}`}
                            placeholder=" "
                            required
                        />
                        <label className="absolute left-4 top-3 text-gray-400 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-2 peer-focus:text-red-500 peer-focus:text-sm font-medium transition-all">
                            Your Email
                        </label>
                    </div>

                    {/* Contact */}
                    <div className="relative">
                        <input
                            type="text"
                            name="contact"
                            value={formData.contact}
                            onChange={handleChange}
                            className={`peer w-full rounded-xl px-4 py-3 border-2 focus:outline-none focus:border-red-500 transition ${inputBgClass}`}
                            placeholder=" "
                            required
                        />
                        <label className="absolute left-4 top-3 text-gray-400 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-2 peer-focus:text-red-500 peer-focus:text-sm font-medium transition-all">
                            Contact Number
                        </label>
                    </div>

                    {/* Message */}
                    <div className="relative">
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows={5}
                            className={`peer w-full rounded-xl px-4 py-3 border-2 focus:outline-none focus:border-red-500 transition resize-none ${inputBgClass}`}
                            placeholder=" "
                            required
                        ></textarea>
                        <label className="absolute left-4 top-3 text-gray-400 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-2 peer-focus:text-red-500 peer-focus:text-sm font-medium transition-all">
                            Your Message
                        </label>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-3 rounded-xl font-semibold shadow-lg transition disabled:opacity-50 ${btnClass}`}
                    >
                        {loading ? 'Sending...' : 'Send Message'}
                    </button>
                </form>

                {/* Contact Info */}
                <div className="mt-10 text-center space-y-2 text-gray-500">
                    <p className="flex justify-center items-center gap-2">📞 Hotline: <strong>+8801928199138</strong></p>
                    <p className="flex justify-center items-center gap-2">📧 Email: <strong>contact@blooddonation.com</strong></p>
                </div>
            </section>
        </div>
    );
};

export default Contact;
