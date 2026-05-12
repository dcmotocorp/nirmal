import { Link } from "react-router";
import { CheckCircle, ArrowRight } from "lucide-react";
import imgHero from "../../assets/homepagebg.png";
import imgWhyNivaran from "../../assets/home.png";
import imgVision from "../../assets/vision5.png";
import imgLegal from "figma:asset/19f7a5160158d8c5c1d3ae075fc5b9654662ac55.png";
import imgGovernance from "figma:asset/3f47a62f1c9812db4061cf0e5d9311f470b5cd86.png";
import imgPolicy from "figma:asset/9f605a97e57ce8c7a478dc75e019b00b5247fcc5.png";
import imgCapacity from "figma:asset/60dab591260bb99cc191796efef931b8e8579396.png";
import imgImpact from "figma:asset/a08358ef018bd7644aa761d0295bc18469eda4de.png";

export default function Home() {
  const services = [
    { title: "Legal Assistance", img: imgLegal, path: "/services/legal-assistance" },
    { title: "Governance & Financial Audits", img: imgGovernance, path: "/services/governance-financial-audits" },
    { title: "Policy Advocacy", img: imgPolicy, path: "/services/policy-advocacy" },
    { title: "Capacity Building", img: imgCapacity, path: "/services/capacity-building" },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#FFF8ED] py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl shadow-lg">
            <img
              src={imgHero}
              alt="Urban governance community"
              className="w-full h-80 sm:h-96 md:h-[28rem] object-cover contrast-110 saturate-110 brightness-105"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 md:px-16">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-tight max-w-3xl mb-4" style={{ textShadow: "0 1px 4px rgba(255,255,255,0.7)" }}>
                Professionalizing Urban Governance, Empowering Residents, and Strengthening Communities.
              </h1>
              <p className="text-sm md:text-base text-gray-800 leading-relaxed max-w-xl mb-7 bg-white/30 rounded-lg px-4 py-2 backdrop-blur-[1px]">
                NIVARAN RWA Watch Foundation is a Section 8 non-profit organization that acts as an independent regulatory advisory partner, collaborating with corporate CSR initiatives to strengthen Resident Welfare Associations (RWAs) through legal guidance, governance reform, and accountability systems.
              </p>
              <Link
                to="/contact"
                className="inline-block px-8 py-3 rounded-md font-semibold text-white text-sm hover:opacity-90 transition-opacity"
                style={{ background: "#E6A020" }}
              >
                GET SUPPORT
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why NIVARAN Exists */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Why NIVARAN Exists</h2>
              <p className="text-gray-600 text-sm md:text-base mb-6 leading-relaxed">
                With rapid urban expansion, many housing societies operate without structured governance mechanisms, leading to:
              </p>
              <ul className="space-y-3">
                {[
                  "Financial opacity and lack of transparency",
                  "Governance gaps and regulatory challenges",
                  "Ineffective dispute resolution systems",
                  "Limited accountability in decision making",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle size={18} className="flex-shrink-0 mt-0.5" style={{ color: "#E6A020" }} />
                    <span className="text-gray-700 text-sm md:text-base">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-gray-600 text-sm md:text-base leading-relaxed">
                NIVARAN addresses these challenges by acting as an independent watchdog and advisory body, helping RWAs adopt transparent, structured, and accountable governance practices.
              </p>
            </div>
            <div>
              <img
                src={imgWhyNivaran}
                alt="Why NIVARAN exists"
                className="w-full h-64 sm:h-80 object-cover rounded-xl shadow-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* The Vision */}
      <section className="py-10 md:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl">
            <img src={imgVision} alt="Vision – city skyline" className="w-full h-72 md:h-96 object-cover contrast-110 saturate-110 brightness-105" />
            <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-center px-6">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3">Our Vision</h2>
              <p className="text-gray-100 text-base md:text-lg font-medium mb-3">
                Strong neighborhoods create strong cities.
              </p>
              <p className="text-gray-200 text-sm md:text-base leading-relaxed max-w-xl mb-7">
                We envision transparent, democratic, accountable, and resident-centric RWAs that foster trust, efficiency, and sustainable community living.
              </p>
              <Link
                to="/about"
                className="inline-block px-8 py-3 rounded-md font-semibold text-white text-sm hover:opacity-90 transition-opacity"
                style={{ background: "#E6A020" }}
              >
                EXPLORE OUR VISION
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">What We Do</h2>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
              Enabling better governance through structured support and advisory.
            </p>
            <p className="text-gray-500 text-sm mt-2 max-w-2xl mx-auto">
              NIVARAN also functions as an independent regulatory advisory partner, collaborating with corporate CSR initiatives to strengthen urban governance systems.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <Link
                key={s.path}
                to={s.path}
                className="group rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="px-4 py-3 flex items-center justify-between" style={{ background: "#E6A020" }}>
                  <span className="text-sm font-bold text-gray-900">{s.title}</span>
                  <ArrowRight size={16} className="text-gray-900 flex-shrink-0" />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/services/legal-assistance"
              className="inline-block px-7 py-3 rounded-md font-semibold text-white text-sm hover:opacity-90 transition-opacity"
              style={{ background: "#E6A020" }}
            >
              EXPLORE OUR SERVICES
            </Link>
          </div>
        </div>
      </section>

      {/* Our 2030 Impact Goals */}
      <section className="py-12 md:py-16 bg-[#FFF8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-10">Our 2030 Impact Goals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
            {/* Short-Term */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-amber-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "#E6A020" }}>
                  <span className="text-white text-xs font-bold">S</span>
                </div>
                <h3 className="font-bold text-gray-900 text-lg">Short-Term Goals</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Building governance capacity across Gurgaon",
                  "Supporting RWAs with structured complaints and systems",
                ].map((g, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle size={16} className="flex-shrink-0 mt-0.5" style={{ color: "#E6A020" }} />
                    <span className="text-gray-600 text-sm">{g}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Long-Term */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-amber-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "#E6A020" }}>
                  <span className="text-white text-xs font-bold">L</span>
                </div>
                <h3 className="font-bold text-gray-900 text-lg">Long-Term Goals</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Establishing a scalable governance model",
                  "Creating accountable and transparent communities at scale",
                ].map((g, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle size={16} className="flex-shrink-0 mt-0.5" style={{ color: "#E6A020" }} />
                    <span className="text-gray-600 text-sm">{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Impact Goal */}
      <section className="pt-12 md:pt-16 pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <img
                src={imgImpact}
                alt="Our Impact"
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-md"
              />
            </div>
            <div>
              <p className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-2">Our Impact Goal</p>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Let's Build Better Communities Together
              </h2>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
                Whether you are an RWA, resident, or community, NIVARAN is here to help you create a transparent, accountable, and stronger community.
              </p>
              <Link
                to="/contact"
                className="inline-block px-7 py-3 rounded-md font-semibold text-white text-sm hover:opacity-90 transition-opacity"
                style={{ background: "#E6A020" }}
              >
                PARTNER WITH US
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
