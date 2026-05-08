import { ServicePageLayout } from "../components/ServicePageLayout";
import imgHero from "figma:asset/cc3721b9c91e3a040f3b646fc631eb7bf1c21e53.png";
import imgOffer from "figma:asset/5b193af9d7ae620b86da20636a21743d8ee07e34.png";
import imgHelps from "figma:asset/7e646fb0300bc5b417b52087268fbbc0dfd6e31b.png";

export default function DisputeResolution() {
  return (
    <ServicePageLayout
      title="Dispute Resolution"
      subtitle="Protecting resident rights through expert legal support and structured guidance. Conflicts within residential communities can disrupt harmony and governance. NIVARAN provides structured mediation and resolution systems to address disputes effectively."
      heroImage={imgHero}
      challenges="Unresolved disputes, lack of neutral mediation, and absence of grievance systems often lead to prolonged conflicts. These issues damage community relationships and undermine trust in governance structures, making it harder for RWAs to function effectively."
      whatWeOffer={[
        "Resident–RWA mediation",
        "Builder–resident conflict resolution",
        "Grievance redressal systems",
        "Structured dispute frameworks",
      ]}
      howItHelps={[
        "Reduces conflict escalation",
        "Promotes fair outcomes",
        "Strengthens relationships",
        "Ensures timely resolution",
      ]}
      image1={imgOffer}
      image2={imgHelps}
    />
  );
}
