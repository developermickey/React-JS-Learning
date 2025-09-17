import React from "react";

const Footer = () => {
  return (
    <footer className="bg-zinc-900 text-gray-300 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Four Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1 - Brand/About */}
          <div>
            <h2 className="text-2xl font-bold text-white">MyApp</h2>
            <p className="mt-2 text-sm">
              Empowering developers with modern web solutions.  
              Learn, build, and grow with us.
            </p>
          </div>

          {/* Column 2 - Company */}
          <div>
            <h3 className="text-lg font-semibold text-white">Company</h3>
            <ul className="mt-2 space-y-2">
              <li><a href="#" className="hover:text-indigo-400">About Us</a></li>
              <li><a href="#" className="hover:text-indigo-400">Careers</a></li>
              <li><a href="#" className="hover:text-indigo-400">Blog</a></li>
              <li><a href="#" className="hover:text-indigo-400">Contact</a></li>
            </ul>
          </div>

          {/* Column 3 - Resources */}
          <div>
            <h3 className="text-lg font-semibold text-white">Resources</h3>
            <ul className="mt-2 space-y-2">
              <li><a href="#" className="hover:text-indigo-400">Docs</a></li>
              <li><a href="#" className="hover:text-indigo-400">Tutorials</a></li>
              <li><a href="#" className="hover:text-indigo-400">Support</a></li>
              <li><a href="#" className="hover:text-indigo-400">API</a></li>
            </ul>
          </div>

          {/* Column 4 - Social Links */}
          <div>
            <h3 className="text-lg font-semibold text-white">Follow Us</h3>
            <div className="mt-3 flex space-x-4">
              <a href="#" className="hover:text-indigo-400">🌐</a>
              <a href="#" className="hover:text-indigo-400">🐦</a>
              <a href="#" className="hover:text-indigo-400">📸</a>
              <a href="#" className="hover:text-indigo-400">💼</a>
            </div>
            <p className="mt-4 text-sm">
              Subscribe to our newsletter for the latest updates.
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-10 border-t border-gray-700 pt-4 text-center text-sm">
          © {new Date().getFullYear()} MyApp. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
