import { Link } from "react-router";
import imgCityBg from "figma:asset/417d2074e8e65dcd03229e1bbf1ef91148a63736.png";

interface CTABannerProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonTo?: string;
}

export function CTABanner({
  title = "Let's Build Better Communities Together",
  subtitle = "Stronger governance starts with collective action. Join us in creating more transparent and accountable communities.",
  buttonText = "CONTACT US",
  buttonTo = "/contact",
}: CTABannerProps) {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-10 md:py-14 max-w-7xl mx-auto w-full">
      <div className="relative overflow-hidden rounded-2xl">
        <img src={imgCityBg} alt="City skyline" className="w-full h-56 md:h-72 object-cover" />
        <div className="absolute inset-0 bg-amber-50/40 flex flex-col items-center justify-center text-center px-6">
          <h2 className="text-gray-900 text-2xl md:text-3xl font-bold mb-2">{title}</h2>
          <p className="text-gray-700 text-sm md:text-base max-w-xl mb-6">{subtitle}</p>
          <Link
            to={buttonTo}
            className="px-8 py-3 rounded-md font-semibold text-white text-sm hover:opacity-90 transition-opacity"
            style={{ background: "#E6A020" }}
          >
            {buttonText}
          </Link>
        </div>
      </div>
    </div>
  );
}
