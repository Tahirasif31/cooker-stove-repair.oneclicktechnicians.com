// components/Testimonials.jsx
import React from "react";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Ahmed Al-Mansoori",
      position: "Head Chef",
      company: "Burj Al Arab",
      rating: 5,
      content:
        "When our commercial induction cooktop failed during VIP service, Dubai Cooker Repair saved us. Their technician arrived within 30 minutes and restored full functionality before dinner service. The same-day repair guarantee is invaluable for our kitchen operations.",
      industry: "Hospitality",
    },
    {
      id: 2,
      name: "Fatima Al-Hashemi",
      position: "Facility Manager",
      company: "Dubai Hills Estate",
      rating: 5,
      content:
        "They service all 68 cooktops in our residential complex. Their maintenance program has reduced repair costs by 45% and eliminated unexpected breakdowns. Professional service for both gas and induction cooktops.",
      industry: "Residential",
    },
    {
      id: 3,
      name: "Dr. Rajiv Sharma",
      position: "Hospital Administrator",
      company: "Dubai Medical Center",
      rating: 5,
      content:
        "Our laboratory heating equipment requires precise temperature control. Dubai Cooker Repair's specialized service ensures we never compromise research standards. Their expertise in medical-grade equipment is unmatched.",
      industry: "Healthcare",
    },
    {
      id: 4,
      name: "Omar Khalid",
      position: "Operations Manager",
      company: "Emirates Flight Catering",
      rating: 5,
      content:
        "After multiple failures with other providers, Dubai Cooker Repair solved our industrial oven issues permanently. Their high-temperature repair expertise keeps our 15,000 daily meal service running flawlessly.",
      industry: "Aviation",
    },
    {
      id: 5,
      name: "Layla Hassan",
      position: "Facilities Director",
      company: "Dubai Mall",
      rating: 5,
      content:
        "They maintain cooktops and ovens for all 85 food outlets in our complex. Their same-day service guarantee means we never have disruptions during peak hours.",
      industry: "Commercial Real Estate",
    },
    {
      id: 6,
      name: "Carlos Rodriguez",
      position: "Plant Manager",
      company: "Al Ain Dairy",
      rating: 5,
      content:
        "Our industrial heating system requires constant precision. Dubai Cooker Repair engineered a solution that maintains perfect operation during high-demand periods. Their 24/7 support prevents production stoppages.",
      industry: "Food Production",
    },
    {
      id: 7,
      name: "Sarah Johnson",
      position: "Owner",
      company: "The Seafood Market",
      rating: 5,
      content:
        "As a small restaurant, a stove failure could ruin our service. Their emergency repair saved our Friday night service. Honest diagnostics make them our permanent repair partner.",
      industry: "Restaurant",
    },
    {
      id: 8,
      name: "Mohammed Al-Farsi",
      position: "Director",
      company: "Gulf Pharmaceuticals",
      rating: 5,
      content:
        "They repaired our laboratory heating equipment with precision. Their certification in handling specialized appliances made them the only choice for our sensitive operations.",
      industry: "Pharmaceutical",
    },
    {
      id: 9,
      name: "Elena Petrova",
      position: "Hotel Manager",
      company: "Atlantis The Palm",
      rating: 5,
      content:
        "With 32 kitchen cooktops and ovens, our needs are complex. Their maintenance program keeps everything running flawlessly. Technicians are the most knowledgeable in Dubai.",
      industry: "Hospitality",
    },
    {
      id: 10,
      name: "James Wilson",
      position: "Operations Director",
      company: "Choithrams Supermarkets",
      rating: 5,
      content:
        "Their predictive maintenance for our in-store bakery ovens has given us zero downtime in three years. The energy optimization program also cut utility costs by 25%.",
      industry: "Retail",
    },
    {
      id: 11,
      name: "Yusuf Khan",
      position: "Owner",
      company: "Spice Emporium",
      rating: 5,
      content:
        "The residential stove repair they performed saved us from complete replacement. Their solution restored full functionality at 1/3 the cost of a new unit. Truly honest technicians.",
      industry: "Residential",
    },
    {
      id: 12,
      name: "Dr. Amina Hassan",
      position: "Research Director",
      company: "Dubai Biotechnology Park",
      rating: 5,
      content:
        "They maintain our laboratory heating equipment with absolute reliability. Certified technicians understand the critical nature of our research appliances.",
      industry: "Research",
    },
  ];

  // Function to render star ratings
  const renderStars = (rating) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${
              i < rating ? "text-yellow-400" : "text-gray-300"
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Trusted by Dubai's Homes & Businesses
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients say about
            our cooker and stove repair services for both residential and
            commercial needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">
                      {testimonial.name}
                    </h3>
                    <p className="text-gray-600">
                      {testimonial.position}, {testimonial.company}
                    </p>
                  </div>
                  <div className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                    {testimonial.industry}
                  </div>
                </div>

                <div className="mb-4">{renderStars(testimonial.rating)}</div>

                <blockquote className="text-gray-600 italic relative pl-4 border-l-2 border-blue-500">
                  "{testimonial.content}"
                </blockquote>
              </div>

              <div className="bg-gray-50 px-6 py-4 border-t border-gray-100">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="bg-blue-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">
                      Verified Client
                    </p>
                    <p className="text-xs text-gray-500">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Updated CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-blue-50 rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Need Cooker or Stove Repair Service Today?
            </h3>
            <p className="text-lg text-gray-600 mb-8">
              Join hundreds of satisfied homes and businesses across Dubai who
              trust Dubai Cooker Repair for fast, reliable cooker and stove
              repairs.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="tel:+971563614561"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300 shadow-lg hover:shadow-xl flex items-center justify-center"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  ></path>
                </svg>
                Call Now: +971 56 361 4561
              </a>
              <a
                href="/contact"
                className="bg-white hover:bg-gray-100 text-blue-600 border-2 border-blue-600 font-bold py-3 px-8 rounded-lg transition duration-300 shadow-lg hover:shadow-xl"
              >
                Request Same-Day Repair
              </a>
            </div>
            <p className="mt-6 text-gray-500 text-sm">
              24/7 availability • Average response time: 45 minutes • Gas,
              induction & electric cookers
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
