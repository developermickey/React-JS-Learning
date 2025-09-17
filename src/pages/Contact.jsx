import React from "react";

const Contact = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900">Contact Us</h2>
          <p className="mt-2 text-lg text-gray-600">
            Have questions or want to work with us? Send us a message below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  rows="4"
                  placeholder="Write your message..."
                  className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-900">Get in Touch</h3>
            <p className="mt-2 text-gray-600">
              You can also reach us through the following details:
            </p>
            <ul className="mt-4 space-y-2">
              <li>
                📍 <span className="text-gray-800">123 Main Street, City, Country</span>
              </li>
              <li>
                📞 <span className="text-gray-800">+91 98765 43210</span>
              </li>
              <li>
                📧 <span className="text-gray-800">support@myapp.com</span>
              </li>
            </ul>
            <div className="mt-6 flex space-x-4">
              <a href="#" className="hover:text-indigo-500">🌐</a>
              <a href="#" className="hover:text-indigo-500">🐦</a>
              <a href="#" className="hover:text-indigo-500">📸</a>
              <a href="#" className="hover:text-indigo-500">💼</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
