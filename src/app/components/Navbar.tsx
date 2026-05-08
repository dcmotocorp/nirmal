import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, ChevronDown } from "lucide-react";
import { NivaranLogo } from "./NivaranLogo";

const services = [
  { label: "Legal Assistance", path: "/services/legal-assistance" },
  { label: "Governance & Financial Audits", path: "/services/governance-financial-audits" },
  { label: "Policy Advocacy", path: "/services/policy-advocacy" },
  { label: "Capacity Building", path: "/services/capacity-building" },
  { label: "Dispute Resolution", path: "/services/dispute-resolution" },
  { label: "Sustainability & Community", path: "/services/sustainability-community" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + "/");

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <NivaranLogo size="sm" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <Link
              to="/about"
              className={`text-sm font-medium transition-colors hover:text-amber-600 ${isActive("/about") ? "text-amber-600" : "text-gray-700"}`}
            >
              About Us
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-amber-600 ${isActive("/services") ? "text-amber-600" : "text-gray-700"}`}
              >
                Our Services <ChevronDown size={14} className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-1 z-50">
                  {services.map((s) => (
                    <Link
                      key={s.path}
                      to={s.path}
                      className={`block px-4 py-2 text-sm hover:bg-amber-50 hover:text-amber-700 transition-colors ${location.pathname === s.path ? "text-amber-700 bg-amber-50" : "text-gray-700"}`}
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/team"
              className={`text-sm font-medium transition-colors hover:text-amber-600 ${isActive("/team") ? "text-amber-600" : "text-gray-700"}`}
            >
              Our Team
            </Link>
            <Link
              to="/contact"
              className={`text-sm font-medium transition-colors hover:text-amber-600 ${isActive("/contact") ? "text-amber-600" : "text-gray-700"}`}
            >
              Impact
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-md text-sm font-semibold text-white transition-colors"
              style={{ background: "#E6A020" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#c98a16")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#E6A020")}
            >
              CONTACT US
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-3 space-y-1">
            <Link
              to="/about"
              className="block px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-amber-50 hover:text-amber-700"
              onClick={() => setMobileOpen(false)}
            >
              About Us
            </Link>

            <div>
              <button
                className="w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-amber-50 hover:text-amber-700"
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              >
                Our Services <ChevronDown size={14} className={`transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
              </button>
              {mobileServicesOpen && (
                <div className="pl-4 space-y-1">
                  {services.map((s) => (
                    <Link
                      key={s.path}
                      to={s.path}
                      className="block px-3 py-2 rounded-md text-sm text-gray-600 hover:bg-amber-50 hover:text-amber-700"
                      onClick={() => setMobileOpen(false)}
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/team"
              className="block px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-amber-50 hover:text-amber-700"
              onClick={() => setMobileOpen(false)}
            >
              Our Team
            </Link>
            <Link
              to="/contact"
              className="block px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-amber-50 hover:text-amber-700"
              onClick={() => setMobileOpen(false)}
            >
              Impact
            </Link>
            <div className="pt-2">
              <Link
                to="/contact"
                className="block w-full text-center px-4 py-2.5 rounded-md text-sm font-semibold text-white"
                style={{ background: "#E6A020" }}
                onClick={() => setMobileOpen(false)}
              >
                CONTACT US
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
