const teamMembers = [
  {
    id: 1,
    name: "Julian Jameson",
    profession: "Profession",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Julian Jameson",
    profession: "Profession",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    id: 3,
    name: "Julian Jameson",
    profession: "Profession",
    image: "https://randomuser.me/api/portraits/women/56.jpg",
  },
  {
    id: 4,
    name: "Julian Jameson",
    profession: "Profession",
    image: "https://randomuser.me/api/portraits/women/28.jpg",
  },
];

const Team = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <p className="text-green-600 font-medium mb-2">Team</p>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Get Quality Education
        </h2>
        <p className="text-gray-500 mb-20 max-w-2xl">
          Problems trying to resolve the conflict between the two major realms
          of Classical physics: Newtonian mechanics
        </p>

        {/* Team Members */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-60 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold text-gray-900">
                  {member.name}
                </h3>
                <p className="text-gray-500 text-sm mb-4">{member.profession}</p>

                {/* Social Links */}
                <div className="flex justify-center gap-4 text-green-600">
                  <a href="#" className="hover:text-green-800">
          
                  </a>
                  <a href="#" className="hover:text-green-800">
                    
                  </a>
                  <a href="#" className="hover:text-green-800">
                    
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
