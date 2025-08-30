import React from "react";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center pl-10 pr-48 py-3">
      <div className="font-bold text-lg ml-16 mr-[-100px]">Brandname</div>
      <ul className="hidden md:flex space-x-8 text-gray-700 font-medium ml-0">
        <li className="hover:text-black cursor-pointer">Home</li>
        <li className="hover:text-black cursor-pointer">Product</li>
        <li className="hover:text-black cursor-pointer">Pricing</li>
        <li className="hover:text-black cursor-pointer">Contact</li>
      </ul>
      <div className="flex items-center space-x-4">
        <button className="text-sm text-green-700 hover:underline">
          Login
        </button>
        <button className="px-4 py-2 bg-green-500 text-white text-sm rounded-md shadow hover:bg-green-600">
          JOIN US
        </button>
      </div>
    </nav>
  );
}
