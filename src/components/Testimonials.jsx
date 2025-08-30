// src/components/Testimonials.jsx
import React from "react";

const Testimonials = () => {
  return (
    <section className="py-16 px-6 md:px-12 bg-white">
      
      <div className="ml-[100px] max-w-2xl mx-auto">
        <p className="text-green-600 font-medium">Testimonials</p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Watch our Courses
        </h2>
        <p className="mt-2 text-gray-600">
          Problems trying to resolve the conflict between the two major realms
          of Classical physics: Newtonian mechanics.
        </p>
      </div>


      <div className="mt-32 mb-32 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        
        <div className="text-center p-6 border rounded-xl shadow-sm">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="User"
            className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
          />
          <p className="text-gray-600 mb-4">
            Slate helps you see how many more days you need to work to reach
            your financial goal for the month and year.
          </p>


          <div className="flex justify-center mb-2">
            {Array(4)
              .fill(0)
              .map((_, i) => (
                <svg
                  key={i}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="w-5 h-5 text-yellow-400"
                >
                  <path d="M12 .587l3.668 7.568L24 9.75l-6 5.868 1.42 8.283L12 19.771l-7.42 4.13L6 15.618 0 9.75l8.332-1.595z" />
                </svg>
              ))}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-5 h-5 text-yellow-400"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 .587l3.668 7.568L24 9.75l-6 5.868 1.42 8.283L12 19.771l-7.42 4.13L6 15.618 0 9.75l8.332-1.595z"
              />
            </svg>
          </div>

          <h4 className="font-bold">Regina Miles</h4>
          <p className="text-gray-500 text-sm">Designer</p>
        </div>

        
        <div className="text-center p-6 border rounded-xl shadow-sm">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="User"
            className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
          />
          <p className="text-gray-600 mb-4">
            Slate helps you see how many more days you need to work to reach
            your financial goal for the month and year.
          </p>

          
          <div className="flex justify-center mb-2">
            {Array(4)
              .fill(0)
              .map((_, i) => (
                <svg
                  key={i}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="w-5 h-5 text-yellow-400"
                >
                  <path d="M12 .587l3.668 7.568L24 9.75l-6 5.868 1.42 8.283L12 19.771l-7.42 4.13L6 15.618 0 9.75l8.332-1.595z" />
                </svg>
              ))}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-5 h-5 text-yellow-400"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 .587l3.668 7.568L24 9.75l-6 5.868 1.42 8.283L12 19.771l-7.42 4.13L6 15.618 0 9.75l8.332-1.595z"
              />
            </svg>
          </div>

          <h4 className="font-bold">John Smith</h4>
          <p className="text-gray-500 text-sm">Developer</p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
