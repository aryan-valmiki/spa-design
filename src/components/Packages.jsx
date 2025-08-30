import React from "react";

export default function Packages() {

    const features = [
  {
    id: 1,
    title: "Certified Teacher",
    description: "The gradual accumulation of information about",
    
  },
  {
    id: 2,
    title: "Expert instruction",
    description: "The gradual accumulation of information about",
    
  },
];

  return (
    <section className="px-40 py-40 bg-white grid md:grid-cols-2 gap-12 items-center">
      
      <div>
        <div className="w-12 h-1 bg-red-500 mb-4"></div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
          Approbable Packages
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

      
      <div className="grid md:grid-cols-2 gap-3">
        {features.map((feature) => (
          <div
            key={feature.id}
            className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition"
          >
            <div className="w-14 h-14 bg-green-500 flex items-center justify-center rounded-md mb-4">
              {feature.icon}
            </div>
            <h3 className="font-bold text-lg text-gray-900 mb-2">
              {feature.title}
            </h3>
            <div className="w-10 h-0.5 bg-red-500 mb-2"></div>
            <p className="text-gray-600 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
