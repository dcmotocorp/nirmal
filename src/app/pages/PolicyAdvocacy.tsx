import { ServicePageLayout } from "../components/ServicePageLayout";
import imgHero from "figma:asset/152501a556e14b42f997e1c20172ce6604a754b4.png";
import imgOffer from "figma:asset/20c54a927afa38b7637ef45d42c154a522341396.png";
import imgHelps from "figma:asset/abca5fee083da9407aea0e283ebddaba8155c804.png";

export default function PolicyAdvocacy() {
  return (
    <ServicePageLayout
      title="Policy Advocacy"
      subtitle="Protecting resident rights through expert legal support and structured guidance. Effective housing governance requires strong policies and regulatory frameworks. NIVARAN works to improve these systems by engaging with authorities and stakeholders."
      heroImage={imgHero}
      challenges={`Effective housing governance requires strong policies and regulatory frameworks. NIVARAN works to improve these systems by engaging with authorities and stakeholders.\n\nGaps in regulatory frameworks and inconsistent implementation often create confusion and inefficiencies in residential governance.`}
      whatWeOffer={[
        "Policy research and analysis",
        "Representation to authorities",
        "White papers and governance reports",
        "Public consultations and engagement",
      ]}
      howItHelps={[
        "Improves regulatory clarity",
        "Represents resident concerns",
        "Strengthens governance frameworks",
        "Drives long-term reform",
      ]}
      image1={imgOffer}
      image2={imgHelps}
    />
  );
}
