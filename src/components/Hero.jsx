import React from "react";

export default function Hero() {
  return (
    <section className="grid md:grid-cols-2 gap-8 items-center px-20 py-16">
      
      <div className="space-y-6">
        <p className="text-green-700 font-medium">Welcome</p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
          Best Learning <br /> Opportunities
        </h1>
        <p className="text-gray-600 max-w-md">
          Our goal is to make online education work for everyone
        </p>
        <div className="flex space-x-4">
          <button className="px-6 py-3 bg-green-500 text-white rounded-md shadow hover:bg-green-600">
            Join Us
          </button>
          <button className="px-6 py-3 border border-green-500 text-green-600 rounded-md hover:bg-green-50">
            Learn More
          </button>
        </div>
      </div>

      
      <div className="flex justify-center relative">
        <img
          src="https://i.ibb.co/4jYtF7B/student.png"
          alt="student"
          className="w-[350px] md:w-[420px] z-10"
        />
        
        <div className="absolute w-72 h-72 bg-blue-200 rounded-full -z-10 top-10 right-10 blur-3xl opacity-40"></div>
      </div>
    </section>
  );
}
