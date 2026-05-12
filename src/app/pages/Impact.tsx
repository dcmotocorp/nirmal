import { Link } from "react-router";
import imgBuildings from "../../assets/imapactfirstimage.png";
import imgOpsEfficiency from "../../assets/impact-index-1.png";
import imgFinancial from "../../assets/impact-index-2.png";
import imgCommunity from "../../assets/impact-index-3.png";
import imgSustainable from "../../assets/impact-index-4.png";
import imgStories from "../../assets/stories_matter.png";
import imgVision from "../../assets/vision5.png";

const pillars = [
  { title: "Operational Efficiency", img: imgOpsEfficiency },
  { title: "Financial Transparency", img: imgFinancial },
  { title: "Community Engagement", img: imgCommunity },
  { title: "Sustainable Practices", img: imgSustainable },
];

const metrics = [
  { value: "XX+", label: "RWAs supported" },
  { value: "XX,000+", label: "Residents impacted" },
  { value: "XX%", label: "Improvement in operational efficiency" },
  { value: "XX+", label: "Sustainability initiatives implemented" },
];

export default function Impact() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 leading-tight">
            Shaping Better Community Living
          </h1>
          <p className="text-amber-600 font-semibold text-sm md:text-base mb-6">
            Designed for better community living
          </p>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            At Nivaran, impact is experienced in everyday living where systems are clearer, processes are simpler, and communities feel more connected. We create structures that quietly transform how RWAs function and how residents engage.
          </p>
        </div>
      </section>

      {/* A More Seamless Way to Live */}
      <section className="bg-[#FFF8ED] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <img
                src={imgBuildings}
                alt="Urban residential community"
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-md"
              />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 leading-tight">
                A more seamless<br />way to live
              </h2>
              <p className="text-amber-600 font-semibold text-sm mb-5">Clarity, trust, and continuity</p>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-8">
                Our work goes beyond problem-solving. We design frameworks that bring consistency to operations, transparency to systems, and ease to everyday interactions allowing communities to function with confidence and stability.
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

      {/* Building Better Communities */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
              Building Better Communities,<br className="hidden sm:block" /> System by System
            </h2>
            <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto">
              We take a holistic approach to community management by strengthening every essential pillar that drives a well-functioning RWA
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="group relative overflow-hidden rounded-xl shadow-sm cursor-pointer">
                <img
                  src={pillar.img}
                  alt={pillar.title}
                  className="w-full h-52 sm:h-60 md:h-72 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-3 py-3">
                  <span className="text-amber-400 font-semibold text-xs sm:text-sm leading-tight block">
                    {pillar.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="bg-white py-12 md:py-16 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Impact Metrics</h2>
            <p className="text-gray-500 text-sm md:text-base">
              Our work continues to create tangible outcomes across
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {metrics.map((m) => (
              <div key={m.label} className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">{m.value}</p>
                <p className="text-gray-500 text-xs sm:text-sm leading-snug">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories That Matter */}
      <section className="bg-white py-12 md:py-16 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Stories That Matter
              </h2>
              <p className="text-amber-600 font-semibold text-sm mb-5">Real change, experienced daily</p>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
                Every number reflects a lived experience where challenges turn into clarity and systems begin to work as they should.
              </p>
              <blockquote className="border-l-4 border-amber-400 pl-4">
                <p className="text-gray-700 text-sm md:text-base leading-relaxed italic mb-2">
                  "With Nivaran's support, our society transitioned from constant disputes to structured, transparent governance."
                </p>
                <footer className="text-gray-500 text-xs font-medium">-RWA Member</footer>
              </blockquote>
            </div>
            <div>
              <img
                src={imgStories}
                alt="Partnership and community trust"
                className="w-full h-64 object-cover rounded-xl shadow-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#FFF8ED] py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Our Approach</h2>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            We collaborate closely with RWAs, residents, and partners to understand challenges, implement practical solutions, and build systems that continue to deliver value well beyond intervention.
          </p>
        </div>
      </section>

      {/* Our Vision */}
      <section className="py-10 md:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl">
            <img
              src={imgVision}
              alt="Vision - strong neighborhoods"
              className="w-full h-72 md:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-black/65 flex flex-col items-center justify-center text-center px-6">
              <p className="text-amber-400 text-sm uppercase tracking-widest font-semibold mb-3">The Vision</p>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
                Strong neighborhoods create strong cities.
              </h2>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8 max-w-xl">
                We envision transparent, democratic, accountable, and resident-centric RWAs that foster trust, efficiency, and sustainable community living.
              </p>
              <Link
                to="/about"
                className="inline-block px-7 py-3 rounded-md font-semibold text-white text-sm border border-amber-500 hover:bg-amber-600 hover:border-amber-600 transition-colors"
              >
                EXPLORE OUR VISION
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
