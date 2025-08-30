import React from "react";

export default function VideoSection() {
  return (
    <section className="px-10 pt-40 pb-32 bg-white grid md:grid-cols-2 gap-12 items-center">
      
      <div className="flex justify-center relative">
        <img
          src="https://i.ibb.co/8b5mSpF/student2.png" 
          alt="student laughing"
          className="w-[350px] md:w-[420px] z-10"
        />
        
        <div className="absolute w-72 h-72 bg-purple-300 rounded-full -z-10 top-10 left-10 blur-3xl opacity-40"></div>
      </div>


      <div>
        <div className="w-12 h-1 bg-red-500 mb-4"></div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
          Video in Live <br /> Action
        </h2>
        <p className="text-gray-600 mb-6 max-w-md">
          Problems trying to resolve the conflict between the two major realms
          of Classical physics: Newtonian mechanics
        </p>
        <a
          href="#"
          className="text-green-600 font-medium flex items-center space-x-1 hover:underline"
        >
          <span>Learn More</span>
          <span>→</span>
        </a>
      </div>
    </section>
  );
}
