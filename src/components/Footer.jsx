import React from 'react';

const Footer = () => {
  return (
    <div className="bg-pink-50 text-gray-800 pt-20">
      {/* Newsletter Section */}
      <div className="text-center py-16 px-4">
        <p className="text-green-600 text-sm font-medium">Newsletter</p>
        <h2 className="text-2xl font-bold my-2">Watch our Courses</h2>
        <p className="text-sm text-gray-600 max-w-xl mx-auto">
          Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics
        </p>

        <div className="mt-20 flex justify-center mb-20">
          <input
            type="email"
            placeholder="Your Email"
            className="px-4 py-2 rounded-l-md border border-gray-300 focus:outline-none w-[500px]"
          />
          <button className="bg-green-400 text-white px-4 py-2 rounded-r-md hover:bg-green-500">
            Subscribe
          </button>
        </div>
      </div>

      {/* Footer Content */}
      <div className="bg-white py-10 px-60">
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 text-sm text-gray-700">
          {/* Company Info */}
          <div>
            <h3 className="font-semibold mb-3">Company Info</h3>
            <ul className="space-y-2">
              <li>About Us</li>
              <li>Carrier</li>
              <li>We are hiring</li>
              <li>Blog</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-3">Legal</h3>
            <ul className="space-y-2">
              <li>About Us</li>
              <li>Carrier</li>
              <li>We are hiring</li>
              <li>Blog</li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="font-semibold mb-3">Features</h3>
            <ul className="space-y-2">
              <li>Business Marketing</li>
              <li>User Analytic</li>
              <li>Live Chat</li>
              <li>Unlimited Support</li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-3">Resources</h3>
            <ul className="space-y-2">
              <li>IOS & Android</li>
              <li>Watch a Demo</li>
              <li>Customers</li>
              <li>API</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-3">Get in Touch</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span>📞</span> (480) 555-0103
              </li>
              <li className="flex items-start gap-2">
                <span>📍</span> 4517 Washington Ave. Manchester, Kentucky 39495
              </li>
              <li className="flex items-start gap-2">
                <span>✉️</span> debra.holt@example.com
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Footer;
