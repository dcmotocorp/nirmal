import { CheckCircle, Eye, Shield, Users } from "lucide-react";
import { Link } from "react-router";
import imgHero from "figma:asset/014b5ad43cd638d0f40b28db5e4ea18edb5814fa.png";
import imgCommunity from "figma:asset/33c38f9c34df4ae8cd1f08f5edefe7063c8c9c42.png";
import imgTeam1 from "figma:asset/09cc5698b215da3c48424aecdd76b14f264414cd.png";
import imgTeam2 from "figma:asset/67552d5493e72e0f905f86a4e667678e112d4a04.png";
import imgTeam3 from "figma:asset/0f7fe09fc5ad5b772dfe67121eeb6d240f779d32.png";
import imgTeam4 from "figma:asset/deadfea27ad5ffa4975ea91b028b1f25a5a34920.png";
import imgVision from "figma:asset/e2f2bf24b30ea9f7dade49a2466689b3254d58d3.png";

export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#FFF8ED] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <img
                src={imgHero}
                alt="About NIVARAN"
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
            <div>
              <p className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-2">About NIVARAN</p>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Strengthening urban governance through structured advisory, and community empowerment.
              </h1>
              <Link
                to="/contact"
                className="inline-block px-7 py-3 rounded-md font-semibold text-white text-sm hover:opacity-90 transition-opacity"
                style={{ background: "#E6A020" }}
              >
                GET SUPPORT
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Where It All Began */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Where It All Began</h2>
              <p className="text-amber-600 text-sm font-medium mb-4">Designed for better community systems</p>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                NIVARAN was born not out of a simple but urgent necessity—out of because of a need, but because of need.
              </p>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed mt-4">
                As cities expand, Resident Welfare Associations (RWAs) are expected to manage finances, resolve conflicts, maintain systems—all without clear training or systems in place. Repeatedly, we saw the same problems repeat: decisions made without accountability, budgets without transparency, and disputes without resolution.
              </p>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed mt-4">
                That's what NIVARAN Foundation was created—to be the structured partner that RWAs and residents needed but never had.
              </p>
            </div>
            <div>
              <img
                src={imgCommunity}
                alt="Community governance"
                className="w-full h-64 object-cover rounded-xl shadow-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="py-12 md:py-16 bg-[#FFF8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Our Philosophy</h2>
          <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto mb-10">
            We believe that inclusive community governance is built on three fundamentals:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: <Eye size={28} />,
                title: "Clarity",
                desc: "Everyone understands their roles, rules, and processes.",
              },
              {
                icon: <Shield size={28} />,
                title: "Transparency",
                desc: "Information is accessible and decisions are visible.",
              },
              {
                icon: <Users size={28} />,
                title: "Accountability",
                desc: "Systems ensure responsibility, not just intention.",
              },
            ].map((p) => (
              <div key={p.title} className="bg-white rounded-xl p-6 shadow-sm border border-amber-50">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: "#FFF0D0", color: "#E6A020" }}
                >
                  {p.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{p.title}</h3>
                <p className="text-gray-600 text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-500 text-sm mt-8 italic">
            When these principles are in place, communities function better—holistically.
          </p>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">How We Work</h2>
            <p className="text-gray-600 text-sm md:text-base mb-6">
              Our work is grounded in a structured and flexible approach:
            </p>
            <ul className="space-y-4">
              {[
                "We begin by understanding the community's specific quality.",
                "We design practical frameworks tailored to the community.",
                "We support implementation so systems are actually adopted.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle size={18} className="flex-shrink-0 mt-0.5" style={{ color: "#E6A020" }} />
                  <span className="text-gray-700 text-sm md:text-base">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-gray-500 text-sm italic">
              This ensures that change is not just planned but actually delivered outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="py-12 md:py-16 bg-[#FFF8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Who We Work With</h2>
            <p className="text-gray-600 text-sm">We collaborate with stakeholders across the ecosystem</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { img: imgTeam1, label: "Resident Welfare Associations (RWAs) managing governance challenges" },
              { img: imgTeam2, label: "Residents seeking fair and working self-systems" },
              { img: imgTeam3, label: "Impact on CSR partners to strengthen urban governance" },
              { img: imgTeam4, label: "Institutions creating lasting needs among urban governance" },
            ].map((item, i) => (
              <div key={i} className="rounded-xl overflow-hidden shadow-md">
                <img src={item.img} alt={item.label} className="w-full h-36 sm:h-48 object-cover" />
                <div className="p-3 bg-white">
                  <p className="text-xs text-gray-600 leading-snug">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why It Matters */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Why It Matters</h2>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-4">
              Urban communities are the primary units of city life. When RWAs function well, they create environments that are more transparent, cooperative, and thereby living.
            </p>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              When they don't, it affects trust, finances, and everyday living. Our work focuses on strengthening the foundation because better communities lead to better cities.
            </p>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="relative py-16 md:py-20 overflow-hidden">
        <img src={imgVision} alt="Vision" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-amber-400 text-sm uppercase tracking-widest font-semibold mb-3">The Vision</p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
            Strong neighborhoods create strong cities.
          </h2>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8">
            We envision transparent, democratic, accountable, and resilient RWAs that build trust and works with their community living. RWAs that help members find and work within their community living.
          </p>
          <Link
            to="/contact"
            className="inline-block px-7 py-3 rounded-md font-semibold text-white text-sm border border-amber-500 hover:bg-amber-600 hover:border-amber-600 transition-colors"
          >
            EXPLORE OUR VISION
          </Link>
        </div>
      </section>
    </div>
  );
}
