import React from "react";
import { Heart, ShoppingCart, Eye, Star, Clock, BookOpen } from "lucide-react";



export default function CoursePackages() {

    const courses = [
        {
            id: 1,
            title: "Watch our Courses",
            subtitle: "2,769 online courses",
            description:
                "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
            sales: 15,
            oldPrice: "$16.48",
            newPrice: "$6.48",
            lessons: 64,
            duration: "22h...",
            rating: 4.9,
            tag: "Sale",
            tagColor: "bg-red-500",
            accessType: "",
            image:
                "https://i.ibb.co/2q5GkM0/pencils.jpg", // placeholder image
        },
        {
            id: 2,
            title: "Our Experts Teacher",
            subtitle: "Lifetime access",
            description:
                "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
            sales: 15,
            oldPrice: "$16.48",
            newPrice: "$6.48",
            lessons: 64,
            duration: "22h...",
            rating: 4.9,
            tag: "Sale",
            tagColor: "bg-red-500",
            accessType: "text-green-600",
            image:
                "https://i.ibb.co/6YXBrBw/blue-yellow.jpg", // placeholder image
        },
    ];

    return (
        <>
            <section className="pl-40 py-20 bg-white pb-56">

                <div className="mb-20">
                    <p className="text-green-600 font-medium">Practice Advice</p>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                        Approbable Packages
                    </h2>
                    <p className="text-gray-600 max-w-2xl">
                        Problems trying to resolve the conflict between the two major realms
                        of Classical physics: Newtonian mechanics
                    </p>
                </div>

                <div className="">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {courses.map((course) => (
                            <div
                                key={course.id}
                                className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition flex"
                            >
                                {/* Image */}
                                <div className="w-[353px] h-full">
                                    <div className="w-full">
                                        <img
                                            src={course.image}
                                            alt={course.title}
                                            className="w-full h-48 object-cover"
                                        />
                                        <span
                                            className={`absolute top-3 left-3 text-white text-xs font-semibold px-3 py-1 rounded ${course.tagColor}`}
                                        >
                                            {course.tag}
                                        </span>
                                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-3">
                                            <button className="bg-white p-2 rounded-full shadow hover:bg-gray-100">
                                                <Heart className="w-4 h-4 text-gray-600" />
                                            </button>
                                            <button className="bg-white p-2 rounded-full shadow hover:bg-gray-100">
                                                <ShoppingCart className="w-4 h-4 text-gray-600" />
                                            </button>
                                            <button className="bg-white p-2 rounded-full shadow hover:bg-gray-100">
                                                <Eye className="w-4 h-4 text-gray-600" />
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex flex-col">
                                    <div className="p-6">
                                        <div className="flex justify-between items-center text-sm mb-2">
                                            <p
                                                className={`${course.accessType || "text-green-600"
                                                    } font-medium`}
                                            >
                                                {course.subtitle}
                                            </p>
                                            <span className="flex items-center space-x-1 bg-gray-100 px-2 py-1 rounded text-gray-700 text-xs">
                                                <Star className="w-3 h-3 text-yellow-500" />
                                                <span>{course.rating}</span>
                                            </span>
                                        </div>

                                        <h3 className="font-bold text-lg text-gray-900 mb-2">
                                            {course.title}
                                        </h3>
                                        <p className="text-gray-600 text-sm mb-4">{course.description}</p>

                                        <p className="text-sm text-gray-500 mb-2">
                                            <span className="line-through mr-2">{course.oldPrice}</span>
                                            <span className="text-red-500 font-semibold">
                                                {course.newPrice}
                                            </span>
                                        </p>

                                        {/* Meta */}
                                        <div className="flex items-center text-gray-500 text-xs mb-4 space-x-4">
                                            <span className="flex items-center space-x-1">
                                                <Clock className="w-4 h-4" /> <span>{course.duration}</span>
                                            </span>
                                            <span className="flex items-center space-x-1">
                                                <BookOpen className="w-4 h-4" />{" "}
                                                <span>{course.lessons} Lessons</span>
                                            </span>
                                            <span>Progress</span>
                                        </div>

                                        <button className="w-full py-2 border border-green-500 text-green-600 rounded-md font-medium hover:bg-green-50">
                                            Learn More →
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </section>
        </>
    );
}
