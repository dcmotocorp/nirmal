import { ServicePageLayout } from "../components/ServicePageLayout";
import imgHero from "figma:asset/423472f29c58f6120732fbfac589f3ab46dd524e.png";
import imgOffer from "figma:asset/3f47a62f1c9812db4061cf0e5d9311f470b5cd86.png";
import imgHelps from "figma:asset/fb95fd2da5704843e91fc9107b00e45e50049da1.png";

export default function SustainabilityCommunity() {
  return (
    <ServicePageLayout
      title="Sustainability & Community"
      subtitle="Protecting resident rights through expert legal support and structured guidance. Sustainable practices are essential for modern residential communities. NIVARAN supports communities in adopting environmentally responsible systems."
      heroImage={imgHero}
      challenges="High waste generation, energy inefficiency, and lack of structured sustainability initiatives often affect long-term community well-being. Without proper systems, communities miss opportunities to reduce costs, improve living standards, and contribute positively to the environment."
      whatWeOffer={[
        "Waste segregation systems",
        "Composting solutions",
        "Solar and energy efficiency initiatives",
        "Water conservation frameworks",
      ]}
      howItHelps={[
        "Reduces environmental impact",
        "Lowers operational costs",
        "Promotes responsible living",
        "Supports long-term sustainability",
      ]}
      image1={imgOffer}
      image2={imgHelps}
    />
  );
}
