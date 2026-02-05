// components/Portfolio.jsx
import React from "react";
import Image from "next/image";

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      src: "/1.png",
      alt: "Professional cooker stove repair in Dubai",
      description:
        "Emergency burner replacement for restaurant during dinner service",
    },
    {
      id: 2,
      src: "/2.png",
      alt: "Commercial stove maintenance Dubai",
      description: "Preventive maintenance for 5-star hotel kitchen cooktops",
    },
    {
      id: 3,
      src: "/3.png",
      alt: "Residential stove installation Dubai",
      description: "Premium cooker installation in luxury penthouse",
    },
    {
      id: 4,
      src: "/4.png",
      alt: "Industrial stove repair Dubai",
      description:
        "Commercial range thermostat replacement for catering service",
    },
    {
      id: 5,
      src: "/5.png",
      alt: "Commercial oven installation Dubai",
      description:
        "High-capacity oven installation for Emirates flight kitchen",
    },
    {
      id: 6,
      src: "/6.png",
      alt: "Energy-efficient stove upgrade Dubai",
      description: "Commercial cooktop modernization for Dubai Mall restaurant",
    },
    {
      id: 7,
      src: "/7.png",
      alt: "Residential oven repair Dubai",
      description: "Heating element replacement in Jumeirah villa",
    },
    {
      id: 8,
      src: "/8.png",
      alt: "Commercial stove installation Dubai",
      description: "New cooktop installation for cafe in Dubai Marina",
    },
    {
      id: 9,
      src: "/9.png",
      alt: "Cooker ignition repair Dubai",
      description: "Emergency ignition system replacement for steakhouse",
    },
    {
      id: 10,
      src: "/10.png",
      alt: "Stove deep cleaning service Dubai",
      description: "Professional degreasing for hotel kitchen range",
    },
    {
      id: 11,
      src: "/11.png",
      alt: "Residential stove maintenance Dubai",
      description: "Annual maintenance for premium built-in cooktop",
    },
    {
      id: 12,
      src: "/12.png",
      alt: "Commercial oven conveyor repair Dubai",
      description: "Conveyor system repair for bakery kitchen",
    },
    {
      id: 13,
      src: "/13.png",
      alt: "Cooktop control panel upgrade Dubai",
      description: "Digital control panel replacement",
    },
    {
      id: 14,
      src: "/14.png",
      alt: "Gas stove leak repair Dubai",
      description: "Gas line leak detection and valve replacement",
    },
    {
      id: 15,
      src: "/15.png",
      alt: "Bakery oven maintenance Dubai",
      description: "Preventive maintenance for artisanal bakery oven",
    },
    {
      id: 16,
      src: "/16.png",
      alt: "Commercial oven installation Dubai",
      description: "Industrial pizza oven installation for restaurant",
    },
    {
      id: 17,
      src: "/rv-technician-replacing-broken-travel-trailer-gas-2025-04-02-15-35-08-utc.jpeg",
      alt: "Stove gas line installation Dubai",
      description: "Gas line installation for new kitchen",
    },
    {
      id: 18,
      src: "/18.png",
      alt: "Residential stove installation Dubai",
      description: "Built-in cooktop installation for luxury villa",
    },
    {
      id: 19,
      src: "/19.png",
      alt: "Oven motor repair Dubai",
      description: "Convection fan motor replacement",
    },
    {
      id: 20,
      src: "/20.png",
      alt: "Commercial stove safety check Dubai",
      description: "Safety inspection for school kitchen",
    },
    {
      id: 21,
      src: "/21.png",
      alt: "Cooktop burner repair Dubai",
      description: "Burner cap and head replacement",
    },
    {
      id: 22,
      src: "/22.png",
      alt: "Restaurant stove repair Dubai",
      description: "Emergency service for busy Dubai restaurant",
    },
    {
      id: 23,
      src: "/23.png",
      alt: "Oven control board replacement Dubai",
      description: "Main control module replacement",
    },
    {
      id: 24,
      src: "/24.png",
      alt: "Smart stove installation Dubai",
      description: "Smart cooker installation in apartment",
    },
    {
      id: 25,
      src: "/25.png",
      alt: "Commercial oven seal replacement Dubai",
      description: "Door gasket replacement for hotel kitchen",
    },
    {
      id: 26,
      src: "/26.png",
      alt: "Stove thermostat repair Dubai",
      description: "Temperature sensor replacement",
    },
    {
      id: 27,
      src: "/27.png",
      alt: "Commercial oven installation Dubai",
      description: "Energy-efficient oven upgrade for catering",
    },
    {
      id: 28,
      src: "/28.png",
      alt: "Cooktop surface repair Dubai",
      description: "Glass top crack repair",
    },
    {
      id: 29,
      src: "/29.png",
      alt: "Stove electrical repair Dubai",
      description: "Wiring harness replacement",
    },
    {
      id: 30,
      src: "/30.png",
      alt: "Residential stove maintenance Dubai",
      description: "Full system tune-up for villa kitchen",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Cooker & Stove Repair Projects
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our portfolio of commercial and residential cooker, stove,
            and oven installations, repairs, and maintenance projects completed
            across Dubai and UAE.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={project.src}
                  alt={project.alt}
                  fill
                  className="object-cover w-full h-full"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="p-5">
                <div className="mt-3 flex items-center">
                  <div className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">
                    Project #{project.id}
                  </div>
                  <div className="ml-2 text-xs text-gray-500">Dubai, UAE</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-0.5">
            <div className="bg-white rounded-lg px-8 py-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Need Cooker or Stove Repair Services?
              </h3>
              <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
                Our certified technicians have completed thousands of successful
                cooker and stove repairs for homes and restaurants across Dubai.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a
                  href="/contact"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300 shadow-lg hover:shadow-xl"
                >
                  Schedule Repair Visit
                </a>
                <a
                  href="tel:+971563614561"
                  className="bg-white hover:bg-gray-100 text-blue-600 border-2 border-blue-600 font-bold py-3 px-8 rounded-lg transition duration-300 shadow-lg hover:shadow-xl"
                >
                  Call Now: +971 56 361 4561
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
