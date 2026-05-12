import { ServicePageLayout } from "../components/ServicePageLayout";
import imgHero from "figma:asset/38419e6e313e999f9c23655a4e59a1b3de90b9fb.png";
import imgOffer from "figma:asset/b1cc793094fed3cea49296307f0126567a7017ff.png";
import imgHelps from "figma:asset/bb4819b894d4487acc8a40450c6d758d4d2d4b38.png";

export default function LegalAssistance() {
  return (
    <ServicePageLayout
      title="Legal Assistance"
      subtitle="Protecting resident rights through expert legal support and structured guidance. Navigating legal and compliance challenges within residential communities can be difficult without the right support. NIVARAN provides accessible legal support to residents and RWAs, ensuring disputes are addressed fairly and in accordance with applicable laws."
      heroImage={imgHero}
      challenges={`Residential communities today face a range of governance and operational challenges that often go unaddressed due to lack of structure and awareness.

From legal ambiguities and financial mismanagement to communication gaps and unresolved disputes, these issues can impact trust, transparency, and overall quality of living. NIVARAN works to identify and address these gaps through structured systems, expert guidance, and a community-focused approach, ensuring that RWAs and residents are better equipped to manage their responsibilities effectively.`}
      whatWeOffer={[
        "Legal advisory for RWA and resident matters",
        "Drafting of notices, complaints, and representations",
        "Support in municipal, HRERA, and consumer matters",
        "Mediation between residents, RWAs, and builders",
        "Legal help desks and grievance systems",
      ]}
      howItHelps={[
        "Ensures compliance with legal frameworks",
        "Reduces disputes through structured intervention",
        "Protects resident rights",
        "Builds trust within communities",
      ]}
      image1={imgOffer}
      image2={imgHelps}
    />
  );
}
