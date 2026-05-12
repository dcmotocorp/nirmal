import { Link } from "react-router";
import { CheckCircle, ChevronRight } from "lucide-react";

export interface ServicePageProps {
  title: string;
  subtitle: string;
  heroImage: string;
  challenges: string;
  whatWeOffer: string[];
  howItHelps: string[];
  image1: string;
  image2: string;
}

export function ServicePageLayout({
  title,
  subtitle,
  heroImage,
  challenges,
  whatWeOffer,
  howItHelps,
  image1,
  image2,
}: ServicePageProps) {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[#FFF8ED] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <img
                src={heroImage}
                alt={title}
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                <Link to="/services/legal-assistance" className="hover:text-amber-600">Our Services</Link>
                <ChevronRight size={12} />
                <span style={{ color: "#E6A020" }}>{title}</span>
              </div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">{title}</h1>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">{subtitle}</p>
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

      {/* Key Challenges */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Key Challenges We Address</h2>
          {challenges.split("\n\n").map((para, i) => (
            <p key={i} className="text-gray-600 text-sm md:text-base leading-relaxed mb-4 last:mb-0">{para}</p>
          ))}
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-12 md:py-16 bg-[#FFF8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">What We Offer</h2>
              <ul className="space-y-3">
                {whatWeOffer.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle size={18} className="flex-shrink-0 mt-0.5" style={{ color: "#E6A020" }} />
                    <span className="text-gray-700 text-sm md:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <img
                src={image1}
                alt="What we offer"
                className="w-full h-64 object-cover rounded-xl shadow-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Helps */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="order-2 lg:order-1">
              <img
                src={image2}
                alt="How it helps"
                className="w-full h-64 object-cover rounded-xl shadow-md"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">How It Helps</h2>
              <ul className="space-y-3">
                {howItHelps.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle size={18} className="flex-shrink-0 mt-0.5" style={{ color: "#E6A020" }} />
                    <span className="text-gray-700 text-sm md:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-12 md:py-16 bg-[#FFF8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Our Approach</h2>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-3xl mx-auto">
            At NIVARAN, our work is guided by a structured, transparent, and community-centric approach. We combine legal expertise with governance frameworks to deliver solutions that are practical, scalable, and aligned with regulatory standards. Our focus is on creating long-term systems that improve accountability and strengthen community governance.
          </p>
        </div>
      </section>
    </div>
  );
}