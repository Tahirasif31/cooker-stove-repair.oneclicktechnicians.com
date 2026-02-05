// components/WhyUs.jsx
import React from "react";

const WhyUs = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose One Click Technicians Repair for Cooker & Stove
            Solutions?
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover why hundreds of homes & businesses in Dubai trust us for
            their critical cooking appliance needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* 24/7 Emergency Support */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-600 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <div className="bg-orange-100 p-3 rounded-lg mr-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-orange-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800">
                24/7 Cooking Emergency
              </h3>
            </div>
            <p className="text-gray-600">
              Cooker failures disrupt meal services immediately. Our
              rapid-response teams are available 365 days/year, with 90-minute
              response times across Dubai. We prevent costly downtime when you
              need us most.
            </p>
          </div>

          {/* Certified Experts */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-600 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <div className="bg-green-100 p-3 rounded-lg mr-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-green-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800">
                Certified Cooker Technicians
              </h3>
            </div>
            <p className="text-gray-600">
              Our technicians hold certifications from leading brands like
              Falcon, AGA, and Wolf. With specialized training in both
              residential and commercial systems, we solve complex cooker issues
              in Dubai's challenging environments.
            </p>
          </div>

          {/* Warranty */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-600 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <div className="bg-red-100 p-3 rounded-lg mr-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-red-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800">
                3-Year Repair Warranty
              </h3>
            </div>
            <p className="text-gray-600">
              Industry-leading warranty on all repairs. Our confidence in
              workmanship gives you peace of mind with Dubai's longest
              protection period - covering parts, labor, and performance for
              both residential and commercial units.
            </p>
          </div>

          {/* Same-Day Service */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-yellow-500 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <div className="bg-yellow-100 p-3 rounded-lg mr-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-yellow-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800">
                Same-Day Repair Guarantee
              </h3>
            </div>
            <p className="text-gray-600">
              85% of repairs completed within 4 hours. We maintain the largest
              inventory of cooker parts in the UAE, enabling us to fix most
              brands on the first visit with no return trips needed.
            </p>
          </div>

          {/* Cost Savings */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-600 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <div className="bg-purple-100 p-3 rounded-lg mr-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-purple-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800">
                Gas & Energy Savings
              </h3>
            </div>
            <p className="text-gray-600">
              Our optimizations reduce gas consumption by up to 25% and energy
              by 20%. We implement efficient burners, proper calibration, and
              smart controllers that cut utility costs while meeting Dubai's
              standards.
            </p>
          </div>

          {/* Industry Specialization */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-cyan-600 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <div className="bg-cyan-100 p-3 rounded-lg mr-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-cyan-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800">
                Sector-Specific Expertise
              </h3>
            </div>
            <p className="text-gray-600">
              Solutions tailored to your specific needs. Whether you're a
              homeowner, restaurant kitchen, hotel, or catering service, our
              repairs meet Dubai Civil Defence regulations and international
              safety standards.
            </p>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="mt-20 bg-gradient-to-r from-orange-600 to-amber-800 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">98.2%</div>
              <p className="text-orange-100">Repair Success Rate</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">12+</div>
              <p className="text-orange-100">Years Experience</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">4,200+</div>
              <p className="text-orange-100">Cookers Repaired</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">4.9/5</div>
              <p className="text-orange-100">Customer Rating</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Experience the One Click Technicians Repair Difference
          </h3>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Join hundreds of satisfied clients including Burj Al Arab, Atlantis
            The Palm, and Dubai homeowners who trust our cooker & stove
            expertise.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="tel:+971563614561"
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300 shadow-lg hover:shadow-xl"
            >
              Call Now: +971 56 361 4561
            </a>
            <a
              href="https://wa.me/971563614561"
              className="bg-white hover:bg-gray-100 text-orange-600 border-2 border-orange-600 font-bold py-3 px-8 rounded-lg transition duration-300 shadow-lg hover:shadow-xl"
            >
              Schedule Free Assessment
            </a>
          </div>
          <p className="mt-6 text-gray-500 text-sm">
            All services include complimentary safety inspection and efficiency
            report
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
