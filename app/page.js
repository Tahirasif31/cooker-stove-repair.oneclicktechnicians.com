// pages/index.js
import FloatingWhatsApp from "@/components/FloatingWhatsapp";
import MainCTAButton from "@/components/MainCTAButton";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import WhyUs from "@/components/WhyUs";
import Head from "next/head";
import Image from "next/image";

export default function Home() {
  const equipmentTypes = [
    {
      category: "🔥 COMMERCIAL COOKERS & STOVES",
      items: [
        "Commercial Gas Ranges",
        "Electric Induction Cooktops",
        "Convection Ovens",
        "Griddles & Flat Tops",
        "Charbroilers & Salamanders",
        "Commercial Woks",
        "Combination Oven Ranges",
        "Pizza Ovens",
      ],
    },
    {
      category: "🏠 RESIDENTIAL COOKERS & STOVES",
      items: [
        "Built-in Gas Cookers",
        "Electric Ceramic Hobs",
        "Dual Fuel Ranges",
        "Smart Induction Cooktops",
        "Double Oven Cookers",
        "Compact Apartment Cookers",
        "Energy Efficient Models",
        "Panel-Ready Designs",
      ],
    },
    {
      category: "⚙️ COMPONENT REPAIRS",
      items: [
        "Burner & Ignition Repairs",
        "Thermostat Calibration",
        "Control Board Programming",
        "Gas Valve Replacements",
        "Heating Element Fixes",
        "Door Seal Replacements",
        "Safety Valve Repairs",
        "Ignition System Troubleshooting",
      ],
    },
    {
      category: "🏥 SPECIALIZED UNITS",
      items: [
        "Industrial Bakery Ovens",
        "Commercial Pizza Ovens",
        "Catering Range Systems",
        "Halal Cooking Equipment",
        "High-Volume Charbroilers",
        "Molecular Gastronomy Stations",
        "Buffet Serving Equipment",
        "Commercial Grill Repair",
      ],
    },
  ];

  const serviceAreas = [
    {
      region: "Downtown & Business Hubs",
      areas: [
        "DIFC (Financial District)",
        "Business Bay Kitchens",
        "Dubai Marina Restaurants",
        "JLT (Jumeirah Lake Towers)",
        "JBR (Jumeirah Beach Residence)",
      ],
    },
    {
      region: "Hospitality Corridors",
      areas: [
        "Palm Jumeirah Hotel Kitchens",
        "Dubai Marina Restaurants",
        "Deira Banquet Halls",
        "Al Barsha Food Courts",
        "Festival City Caterers",
      ],
    },
    {
      region: "Healthcare & Institutions",
      areas: [
        "Dubai Healthcare City Cafeterias",
        "Hospital Nutrition Centers",
        "University Campus Kitchens",
        "School Cafeterias",
        "Research Facility Kitchens",
      ],
    },
    {
      region: "Residential Communities",
      areas: [
        "Arabian Ranches Villas",
        "JVC Apartments",
        "Mirdif Compounds",
        "Greens Towers",
        "Motor City Townhouses",
      ],
    },
    {
      region: "Industrial Zones",
      areas: [
        "Jebel Ali Staff Kitchens",
        "Dubai Industrial City Factories",
        "Al Quoz Production Kitchens",
        "Ras Al Khor Worker Camps",
        "Dubai Investments Park",
      ],
    },
  ];

  const industrySolutions = [
    {
      id: "restaurants",
      title: "Restaurants/Hotels",
      quote:
        '"Prevented AED 18k daily loss! Fixed commercial range during dinner rush. Temporary cooktop deployed during repair."',
      services: [
        "Night shift repairs",
        "Dubai Tourism compliance",
        "Gas pressure optimization",
        "Heat distribution solutions",
      ],
    },
    {
      id: "healthcare",
      title: "Hospitals/Catering",
      quote:
        '"Fixed ICU staff kitchen cooker mid-shift. Ensured uninterrupted meal service for critical care patients."',
      services: [
        "Medical-grade compliance",
        "Temperature calibration",
        "DHCC certification",
        "Safety system upgrades",
      ],
    },
    {
      id: "residential",
      title: "Homes/Villas",
      quote:
        '"Saved Arabian Ranches villa dinner party! Repaired dual oven cooker 1 hour before guests arrived."',
      services: [
        "Weekend/evening slots",
        "Child-safety lock installs",
        "Smart home integration",
        "Gas leak detection",
      ],
    },
  ];

  const repairProcess = [
    {
      step: 1,
      title: "Call +971 56 361 4561",
      description: "Free phone diagnosis with repair booking",
    },
    {
      step: 2,
      title: "90-Minute Tech Dispatch",
      description: "Real-time technician tracking",
    },
    {
      step: 3,
      title: "On-Site Fix Attempt",
      description: "82% resolved same visit",
    },
    {
      step: 4,
      title: "Temporary Cooktop Installed",
      description: "For complex repairs (4-48hrs)",
    },
    {
      step: 5,
      title: "Safety Certification",
      description: "Gas pressure test + compliance report",
    },
  ];

  const maintenancePlans = [
    {
      name: "HOME PROTECTION",
      price: "AED 650/quarter",
      visits: "2/year",
      coverage: "Burner cleaning & safety check",
      bestFor: "Villas/Apartments",
      perk: "15% off emergency calls",
    },
    {
      name: "BUSINESS SHIELD",
      price: "AED 1,800/month",
      visits: "Quarterly",
      coverage: "Full system + gas pressure test",
      bestFor: "Cafes/Small Kitchens",
      perk: "Free temperature calibration",
    },
    {
      name: "ENTERPRISE CARE",
      price: "AED 12,000/year",
      visits: "Monthly",
      coverage: "24/7 priority response",
      bestFor: "Hotels/Hospitals",
      perk: "Free temporary cooktops",
    },
  ];

  const faqs = [
    {
      question: "Do you repair professional brands like Falcon and AGA?",
      answer:
        "Yes! Certified for Falcon, AGA, Rangemaster, Wolf, and all premium brands",
    },
    {
      question: "Can you handle Dubai Civil Defence gas compliance?",
      answer:
        "We provide audit-ready certificates for: DCD gas safety, DTCM (Hotels), FSA (Food Safety)",
    },
    {
      question: "What if my cooker needs imported European parts?",
      answer:
        "Jebel Ali warehouse stocks 900+ parts. Priority air shipping from UK/Germany (avg. 24hrs)",
    },
    {
      question: "Do you service smart induction cooktops?",
      answer:
        "Yes! Trained on Miele Dialog, Bosch Home Connect, Siemens iQ700, and Samsung SmartThings systems",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Head>
        <title>
          Emergency Commercial & Residential Cooker/Stove Repair Dubai |
          90-Minute Response
        </title>
        <meta
          name="description"
          content="24/7 certified cooker & stove repair in Dubai for homes & businesses. 90-minute response guarantee. Free temporary cooktops during repairs. 100% fix guarantee."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-900 to-amber-800 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-pulse">
            EMERGENCY COOKER & STOVE REPAIR DUBAI & UAE
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            90-Minute Response Guarantee | 40+ Cooker Brands & Types | Prevent
            AED 15,000+/Hour Losses
          </p>

          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 max-w-3xl mx-auto mb-8">
            <p className="text-lg md:text-xl mb-4">
              24/7 Certified Technicians • Gas Safety Compliant Repairs • Free
              Temporary Cooktops During Repairs • 100% Fix Guarantee
            </p>
            <MainCTAButton />

            <p className="mt-3 text-sm italic">
              (Lines Open 24/7 - No Overtime Charges)
            </p>
          </div>
        </div>
      </section>

      <FloatingWhatsApp />

      {/* Image after Hero Section */}
      <div className="flex justify-center mt-8">
        <Image
          src="/hero.jpg"
          alt="Commercial & Residential Cooker/Stove Repair Dubai"
          width={1000}
          height={250}
          className="rounded-xl shadow-md"
        />
      </div>

      {/* Specialties Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
            🔥 OUR SPECIALTIES: 40+ COOKER & STOVE TYPES
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {equipmentTypes.map((category, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 border border-orange-100"
              >
                <h3 className="text-xl font-bold mb-4 text-black">
                  {category.category}
                </h3>
                <ul className="space-y-2">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-red-500 mr-2">•</span>
                      <span className="text-gray-800">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-gray-50 p-6 rounded-xl text-gray-800 ">
            <h3 className="text-xl font-bold mb-4">Full Repair Capabilities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "AGA Cookers",
                "Falcon Ranges",
                "Rangemaster Cookers",
                "Wolf Commercial Ranges",
                "Bosch Cooktops",
                "Siemens Induction Hobs",
                "Miele Gas Cookers",
                "Samsung Smart Cooktops",
                "LG Electric Cookers",
                "Whirlpool Built-in Ovens",
                "Electrolux Ceramic Hobs",
                "Panasonic Microwaves",
                "GE Profile Series",
                "Frigidaire Gallery",
                "Maytag Commercial",
                "Jackson Conveyor Ovens",
                "Burner Replacements",
                "Ignition System Repairs",
                "Thermostat Calibration",
                "Gas Valve Replacements",
                "Heating Element Fixes",
                "Control Board Programming",
                "Door Seal Replacements",
                "Safety Valve Repairs",
                "Oven Light Replacements",
                "Temperature Sensor Fixes",
                "Gas Leak Detection",
                "Flame Failure Repairs",
                "Hob Surface Restoration",
                "Convection Fan Repairs",
                "Smart Home Integration",
                "Error Code Diagnostics",
                "Preventive Maintenance",
                "DCD Safety Certification",
              ].map((item, index) => (
                <div key={index} className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-orange-50 px-4 text-gray-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
            📍 DUBAI SERVICE AREAS: 50+ NEIGHBORHOODS COVERED
          </h2>
          <p className="text-center text-gray-600 mb-10">
            Hyper-Localized for "Emergency Cooker Repair Near Me" Searches
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceAreas.map((area, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-xl font-bold text-orange-800 mb-4">
                  {area.region}
                </h3>
                <ul className="space-y-2">
                  {area.areas.map((location, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-orange-500 mr-2">•</span>
                      <span>{location}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="bg-white inline-block px-6 py-3 rounded-full shadow-md text-orange-700 font-semibold">
              We Cover All Dubai Emirates + Northern Emirates Emergency Calls
            </p>
          </div>
        </div>
      </section>

      {/* Industry Solutions */}
      <section className="py-16 px-4 text-gray-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
            🏢 INDUSTRY-SPECIFIC SOLUTIONS
          </h2>

          <div className="space-y-16">
            {[
              {
                id: 1,
                title: "Restaurants & Cafes",
                quote:
                  "Our 24/7 emergency stove repair keeps your kitchen operational during critical service hours",
                services: [
                  "Commercial burner repair & replacement",
                  "Oven thermostat calibration",
                  "Gas line pressure testing",
                  "Commercial range maintenance programs",
                  "Exhaust hood cleaning coordination",
                  "High-heat cooktop restoration",
                ],
              },
              {
                id: 2,
                title: "Hotels & Resorts",
                quote:
                  "We maintain 5-star cooking standards with specialized luxury appliance care",
                services: [
                  "Banquet kitchen oven maintenance",
                  "Suite cooktop safety inspections",
                  "Commercial convection oven repair",
                  "Induction cooktop upgrades",
                  "Suite kitchen appliance certification",
                  "24/7 emergency response",
                ],
              },
              {
                id: 3,
                title: "Catering Companies",
                quote:
                  "Mobile repair units ready at your event locations for on-site cooking equipment fixes",
                services: [
                  "Mobile cooking unit repairs",
                  "High-volume oven calibration",
                  "Event site gas line safety checks",
                  "Thermal imaging diagnostics",
                  "Backup equipment provisioning",
                  "Seasonal maintenance contracts",
                ],
              },
              {
                id: 4,
                title: "Bakeries & Patisseries",
                quote:
                  "Precision oven temperature control for perfect baking results every time",
                services: [
                  "Convection oven calibration",
                  "Stone deck oven repairs",
                  "Proofing cabinet maintenance",
                  "Thermocouple replacement",
                  "Rotating rack oven servicing",
                  "Baking temperature verification",
                ],
              },
              {
                id: 5,
                title: "Hospitals & Healthcare",
                quote:
                  "Medical-grade appliance sanitation and safety-certified repairs",
                services: [
                  "NSF-certified repairs",
                  "Temperature accuracy certification",
                  "Anti-microbial surface treatment",
                  "Commercial steam oven maintenance",
                  "Emergency shutdown protocols",
                  "Compliance documentation",
                ],
              },
              {
                id: 6,
                title: "Residential Services",
                quote:
                  "Luxury home cooker installations with premium maintenance packages",
                services: [
                  "Smart appliance integration",
                  "Built-in cooktop installation",
                  "Gas safety inspections",
                  "Premium brand specialists",
                  "Villa kitchen upgrades",
                  "Extended warranty options",
                ],
              },
            ].map((industry) => (
              <div
                key={industry.id}
                className="bg-white rounded-2xl shadow-xl p-8"
              >
                <h3 className="text-2xl font-bold text-blue-800 mb-4">
                  {industry.title}
                </h3>
                <blockquote className="text-xl italic bg-blue-50 p-6 rounded-xl mb-6 border-l-4 border-blue-500">
                  {industry.quote}
                </blockquote>

                <h4 className="text-xl font-bold text-blue-800 mb-4">
                  Special Services:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {industry.services.map((service, idx) => (
                    <div
                      key={idx}
                      className="flex items-start bg-green-50 p-4 rounded-lg"
                    >
                      <span className="text-green-500 mr-2 text-xl">✓</span>
                      <span className="font-medium">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Portfolio />

      {/* Emergency Repair Process */}
      <section className="py-16 bg-gradient-to-br from-red-900 to-orange-700 text-white px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            ⚡ EMERGENCY COOKER & STOVE REPAIR PROCESS
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              {
                step: "1",
                title: "Emergency Call",
                description:
                  "Call our 24/7 hotline for immediate stove repair assistance",
              },
              {
                step: "2",
                title: "Fast Dispatch",
                description:
                  "Technician dispatched within 45 minutes to your location",
              },
              {
                step: "3",
                title: "Safety Inspection",
                description:
                  "Gas leak detection and electrical safety assessment",
              },
              {
                step: "4",
                title: "Immediate Repair",
                description: "On-the-spot fixes with premium replacement parts",
              },
              {
                step: "5",
                title: "Test & Verify",
                description:
                  "Full functionality testing and safety certification",
              },
            ].map((step, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20"
              >
                <div className="w-12 h-12 rounded-full bg-white text-red-900 flex items-center justify-center font-bold text-xl mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-orange-100">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href="tel:+971563614561"
              className="inline-block bg-white text-red-900 font-bold text-xl py-4 px-10 rounded-full shadow-lg hover:bg-gray-100 transition duration-300"
            >
              Call for Emergency Stove Repair: +971 56 361 4561
            </a>
          </div>
        </div>
      </section>

      {/* Maintenance Plans */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-800">
            📝 COOKER & STOVE MAINTENANCE PLANS
          </h2>
          <p className="text-center text-xl text-gray-600 mb-12">
            Prevent 85% of Cooking Breakdowns
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Essential Care",
                price: "AED 299/month",
                visits: "Quarterly",
                coverage: "1-2 Appliances",
                bestFor: "Homeowners & Small Kitchens",
                perk: "10% Discount on Repairs",
              },
              {
                name: "Commercial Pro",
                price: "AED 699/month",
                visits: "Monthly",
                coverage: "3-5 Units",
                bestFor: "Restaurants & Catering",
                perk: "Priority Service & 15% Discount",
              },
              {
                name: "Enterprise Solution",
                price: "AED 1,199/month",
                visits: "Bi-Weekly",
                coverage: "5+ Cooking Stations",
                bestFor: "Hotels & Large Kitchens",
                perk: "24/7 Support & 20% Discount",
              },
            ].map((plan, index) => (
              <div
                key={index}
                className={`rounded-2xl shadow-xl overflow-hidden ${
                  index === 1
                    ? "ring-4 ring-red-500 ring-opacity-50"
                    : "ring-1 ring-gray-200"
                }`}
              >
                <div
                  className={`p-6 text-center ${
                    index === 0
                      ? "bg-red-100"
                      : index === 1
                      ? "bg-gradient-to-r from-red-600 to-orange-500 text-white"
                      : "bg-gray-100"
                  }`}
                >
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  <div className="mt-4">
                    <span
                      className={`text-3xl font-bold ${
                        index === 1 ? "text-white" : "text-red-700"
                      }`}
                    >
                      {plan.price}
                    </span>
                  </div>
                </div>
                <div className="p-6 bg-white">
                  <ul className="space-y-4">
                    <li className="flex justify-between">
                      <span className="text-gray-600">Visits:</span>
                      <span className="font-bold">{plan.visits}</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-gray-600">Coverage:</span>
                      <span className="font-bold">{plan.coverage}</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-gray-600">Best For:</span>
                      <span className="font-bold">{plan.bestFor}</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-gray-600">Perk:</span>
                      <span className="font-bold text-green-600">
                        {plan.perk}
                      </span>
                    </li>
                  </ul>
                  <a
                    href="tel:+971563614561"
                    className="block mt-8 w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-medium transition duration-300 text-center"
                  >
                    Schedule Service
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gray-900 text-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Is Your Kitchen Down Costing You AED 8,000+/Day?
            </h2>
            <p className="text-xl text-gray-300">
              Get 24/7 Emergency Cooker & Stove Repair
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-red-800/30 backdrop-blur-sm p-6 rounded-xl border border-red-500/30">
              <h3 className="text-xl font-bold mb-4">
                Emergency Repair Hotline
              </h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <span className="text-2xl mr-3">📞</span>
                  <span className="text-xl font-bold">+971 56 361 4561</span>
                </div>
                <div className="flex items-center">
                  <span className="text-2xl mr-3">📱</span>
                  <span className="text-xl font-bold">
                    WhatsApp: +971 56 361 4561
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-red-800/30 backdrop-blur-sm p-6 rounded-xl border border-red-500/30">
              <h3 className="text-xl font-bold mb-4">Service Coordination</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <span className="text-2xl mr-3">✉️</span>
                  <span className="text-xl">
                    stoveexperts
                    <br />
                    dubai@gmail.com
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="text-2xl mr-3">🌐</span>
                  <a
                    href="https://wa.me/971563614561"
                    className="text-xl underline"
                  >
                    Book Online Service
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-red-800/30 backdrop-blur-sm p-6 rounded-xl border border-red-500/30 lg:col-span-2">
              <h3 className="text-xl font-bold mb-4">Service Centers</h3>
              <div className="space-y-4">
                <div className="flex">
                  <span className="text-2xl mr-3">🏭</span>
                  <div>
                    <p className="font-bold">Commercial Kitchen Hub</p>
                    <p>Jebel Ali Industrial Zone, Warehouse 7C</p>
                  </div>
                </div>
                <div className="flex">
                  <span className="text-2xl mr-3">🏠</span>
                  <div>
                    <p className="font-bold">Residential Service Center</p>
                    <p>Business Bay, Near Downtown Dubai</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <a
              href="#maintenance-guide"
              className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold py-4 px-8 rounded-full shadow-lg hover:opacity-90 transition duration-300"
            >
              🔥 Get Free Stove Safety Guide
            </a>
          </div>
        </div>
      </section>

      <WhyUs />

      {/* FAQ Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
            ❓ COMMERCIAL STOVE REPAIR FAQ
          </h2>

          <div className="space-y-6">
            {[
              {
                question:
                  "How quickly can you respond to emergency stove breakdowns?",
                answer:
                  "Our rapid response team reaches most Dubai locations within 45 minutes. We guarantee on-site arrival within 90 minutes for all commercial kitchen emergencies, 24/7.",
              },
              {
                question: "Do you repair all brands of commercial cookers?",
                answer:
                  "Yes, our technicians are certified on all major brands including Siemens, Electrolux, Falcon, Wolf, and Middle Eastern market specialists. We maintain parts inventory for 50+ brands.",
              },
              {
                question:
                  "What safety certifications do your technicians hold?",
                answer:
                  "All technicians hold DEWA gas safety certification, NFPA electrical safety training, and Dubai Civil Defense commercial kitchen compliance certification.",
              },
              {
                question:
                  "How do Dubai's climate conditions affect cooking equipment?",
                answer:
                  "High humidity accelerates corrosion, while sand/dust causes burner clogging. Our maintenance plans include climate-specific protocols to combat these issues and extend equipment lifespan.",
              },
              {
                question: "Can you service equipment during off-hours?",
                answer:
                  "Absolutely. 78% of our commercial repairs are completed outside regular business hours to minimize disruption to your kitchen operations.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                <div className="p-6">
                  <h3 className="text-xl font-bold text-red-700">
                    {faq.question}
                  </h3>
                  <p className="mt-3 text-gray-700">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance Guide Section */}
      <section
        id="maintenance-guide"
        className="py-16 bg-gradient-to-r from-red-600 to-orange-600 text-white px-4"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Download Our Free Stove Maintenance Guide
          </h2>
          <h3 className="text-2xl font-bold mb-8 bg-white/20 p-4 rounded-lg">
            "Prevent 85% of Stove Breakdowns in Commercial Kitchens"
          </h3>

          <div className="bg-white/20 backdrop-blur-sm p-8 rounded-2xl max-w-2xl mx-auto">
            <div className="mb-6 text-left">
              <p className="font-bold text-xl mb-4">Includes:</p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span className="text-lg">
                    Dubai gas pressure troubleshooting guide
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span className="text-lg">
                    Burner cleaning protocols for sand/dust buildup
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span className="text-lg">
                    Daily/weekly/monthly maintenance checklist
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span className="text-lg">
                    Gas leak detection and emergency procedures
                  </span>
                </li>
              </ul>
            </div>

            <form action="/submit" method="POST" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    name="name"
                    className="w-full p-3 border border-gray-300 rounded-lg text-gray-800"
                    placeholder="Business Name"
                    required
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    className="w-full p-3 border border-gray-300 rounded-lg text-gray-800"
                    placeholder="Email Address"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <input
                    type="tel"
                    name="phone"
                    className="w-full p-3 border border-gray-300 rounded-lg text-gray-800"
                    placeholder="Phone Number"
                    required
                  />
                </div>
                <div>
                  <select
                    name="businessType"
                    className="w-full p-3 border border-gray-300 rounded-lg text-gray-800"
                    required
                  >
                    <option value="">Select Industry</option>
                    <option value="restaurant">Restaurant/Cafe</option>
                    <option value="hotel">Hotel/Resort</option>
                    <option value="catering">Catering Service</option>
                    <option value="bakery">Bakery/Patisserie</option>
                    <option value="healthcare">Healthcare Facility</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <textarea
                  name="equipment"
                  className="w-full p-3 border border-gray-300 rounded-lg text-gray-800"
                  placeholder="List your stove/cooker models (optional)"
                  rows="3"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-white text-red-700 font-bold py-4 rounded-lg hover:bg-gray-100 transition duration-300"
              >
                Download Free Maintenance Guide
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-orange-50 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
            💬 CLIENT TESTIMONIALS
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="text-yellow-500 text-4xl mb-4">"</div>
              <p className="text-xl italic mb-6">
                "Saved our banquet service during a 500-guest wedding! Their
                emergency team repaired our commercial range in under 90 minutes
                when we had no backup."
              </p>
              <div className="flex items-center">
                <div className="ml-4">
                  <p className="font-bold">Grand Hyatt Dubai</p>
                  <p className="text-gray-600">Executive Chef</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="text-yellow-500 text-4xl mb-4">"</div>
              <p className="text-xl italic mb-6">
                "Fixed our industrial pizza oven minutes before Friday dinner
                rush! Their mobile unit arrived faster than promised and had the
                exact parts needed."
              </p>
              <div className="flex items-center">
                <div className="ml-4">
                  <p className="font-bold">Rossovivo Italian Kitchen</p>
                  <p className="text-gray-600">Kitchen Manager</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg md:col-span-2">
              <div className="text-yellow-500 text-4xl mb-4">"</div>
              <p className="text-xl italic mb-6">
                "Prevented a potential gas disaster in our villa! Technician
                detected a leak we didn't notice and replaced the faulty line
                immediately. Their safety-first approach is why we trust them
                with all our appliances."
              </p>
              <div className="flex items-center">
                <div className="ml-4">
                  <p className="font-bold">Al Fahidi Family</p>
                  <p className="text-gray-600">Homeowners in Emirates Hills</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}

      <Testimonials />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <a
              href="tel:+971563614561"
              className="inline-block bg-red-600 hover:bg-red-700 text-white text-xl font-bold py-4 px-8 rounded-full shadow-lg mb-4"
            >
              🔥 COOKER EMERGENCY: +971 56 361 4561
            </a>
            <p className="text-gray-400">
              24/7 Support • 90-Minute Response Guarantee
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Service Areas</h3>
              <div className="grid grid-cols-2 gap-2">
                <p className="text-gray-400">Downtown Dubai</p>
                <p className="text-gray-400">Dubai Marina</p>
                <p className="text-gray-400">Jumeirah</p>
                <p className="text-gray-400">Jebel Ali</p>
                <p className="text-gray-400">Business Bay</p>
                <p className="text-gray-400">Al Barsha</p>
                <p className="text-gray-400">Palm Jumeirah</p>
                <p className="text-gray-400">Deira</p>
                <p className="text-gray-400">Bur Dubai</p>
                <p className="text-gray-400">Al Quoz</p>
                <p className="text-gray-400">Jumeirah Lake Towers</p>
                <p className="text-gray-400">Dubai Hills</p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Gas Cooker Repair
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Induction Cooktop Repair
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Oven Repair
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Maintenance Plans
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-gray-400 hover:text-white">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Contact Info</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="mr-2">📞</span>
                  <span>+971 56 361 4561</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✉️</span>
                  <span>tahirasif31@gmail.com</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">🏢</span>
                  <span>
                    Warehouse 7, Street 12, Jebel Ali Industrial Hub, Dubai
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">⏰</span>
                  <span>24/7 Service - 365 Days a Year</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
            <p>
              © {new Date().getFullYear()} Dubai Cooker Repair. All rights
              reserved.
            </p>
            <p className="mt-2 text-sm">
              Specializing in Bosch, Siemens, LG, Samsung, Whirlpool, Electrolux
              & Commercial Brands
            </p>
          </div>
        </div>
      </footer>

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Commercial & Residential Cooker and Stove Repair",
            provider: {
              "@type": "LocalBusiness",
              name: "Dubai Cooker Repair",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Dubai",
                addressRegion: "DU",
              },
              telephone: "+971563614561",
              openingHours: "24/7",
              image: "https://example.com/logo.png",
            },
            areaServed: [
              "Downtown Dubai",
              "Dubai Marina",
              "Jumeirah",
              "Jebel Ali",
              "Business Bay",
              "Al Barsha",
              "Palm Jumeirah",
              "Deira",
              "Bur Dubai",
              "Al Quoz",
              "Jumeirah Lake Towers",
              "Dubai Hills",
              "DIFC",
              "JBR",
              "Dubai Investments Park",
              "Dubai Healthcare City",
              "Arabian Ranches",
              "JVC",
              "Mirdif",
              "Greens",
              "Motor City",
            ],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Cooker and Stove Repair Services",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Emergency Cooker Repair",
                    description:
                      "24/7 emergency service for gas, electric and induction cookers",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Gas Cooker Repair",
                    description:
                      "Expert repair for gas cookers, stoves and ovens",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Commercial Cooker Service",
                    description:
                      "Repair and maintenance for industrial cookers in restaurants and hotels",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Cooktop Maintenance Plans",
                    description:
                      "Preventive maintenance programs to extend appliance lifespan",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Cooker Installation",
                    description:
                      "Professional installation of new residential and commercial cookers",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Cooker Parts Replacement",
                    description:
                      "Genuine parts replacement for all major cooker brands",
                  },
                },
              ],
            },
            description:
              "Expert cooker and stove repair services for homes and businesses across Dubai. 24/7 emergency service with 90-minute response guarantee.",
          }),
        }}
      />
    </div>
  );
}
