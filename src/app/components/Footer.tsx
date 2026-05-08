import { Link } from "react-router";
import { NivaranLogo } from "./NivaranLogo";
import { Mail, MapPin, Phone, Globe, Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1A0E06] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <NivaranLogo variant="light" size="sm" />
            <p className="mt-4 text-gray-400 text-sm leading-relaxed max-w-xs">
              A platform focused on resolving community challenges through expert guidance, governance, and structured support.
            </p>
            <Link
              to="/contact"
              className="inline-block mt-5 px-5 py-2.5 rounded-md text-sm font-semibold text-white border border-amber-500 hover:bg-amber-600 hover:border-amber-600 transition-colors"
            >
              BECOME A MEMBER
            </Link>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-amber-400 font-semibold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "Home", path: "/" },
                { label: "About Nivaran", path: "/about" },
                { label: "Our Initiatives", path: "/services/legal-assistance" },
                { label: "Team & Advisors", path: "/team" },
                { label: "Raise a Concern", path: "/contact" },
                { label: "RWA Support", path: "/services/legal-assistance" },
                { label: "Resources", path: "/about" },
                { label: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-gray-400 text-sm hover:text-amber-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-amber-400 font-semibold text-sm uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Mail size={14} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <a href="mailto:nivaran@niwawatchfoundation.com" className="text-gray-400 text-sm hover:text-amber-400 transition-colors break-all">
                  nivaran@niwawatchfoundation.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm">
                  T05/502, Vipul Belmonte, Golf Course Road, Sector 53, Gurgaon – 122011
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={14} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm">+91 9811812124 | 8860741250</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe size={14} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <a href="https://www.niwawatchfoundation.co" className="text-gray-400 text-sm hover:text-amber-400 transition-colors">
                  www.niwawatchfoundation.co
                </a>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center hover:bg-amber-600 transition-colors"
              >
                <Facebook size={16} className="text-white" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center hover:bg-amber-600 transition-colors"
              >
                <Instagram size={16} className="text-white" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-xs">
          © {new Date().getFullYear()} NIVARAN Rwawatch Foundation. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
