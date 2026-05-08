import { ServicePageLayout } from "../components/ServicePageLayout";
import imgHero from "figma:asset/86db0ada0e49d28be44069880d925dc9cafe3f9a.png";
import imgOffer from "figma:asset/ae11bd0988628d08fa9cce83a78838c7a4a70fa0.png";
import imgHelps from "figma:asset/ed83588dc4b54bd9a94e496483c67dd9c70c68f2.png";

export default function CapacityBuilding() {
  return (
    <ServicePageLayout
      title="Capacity Building"
      subtitle="Protecting resident rights through expert legal support and structured guidance. Capacity building begins with informed and capable stakeholders. NIVARAN equips RWAs with the knowledge needed for effective management."
      heroImage={imgHero}
      challenges="Lack of awareness, training, and structured knowledge often leads to poor decision-making and inefficient governance. Without proper capacity, RWAs struggle to implement best practices, manage finances effectively, or engage residents in meaningful participation."
      whatWeOffer={[
        "Legal literacy programs",
        "Training for RWA office-bearers",
        "Consumer awareness initiatives",
        "Digital governance tools",
      ]}
      howItHelps={[
        "Improves governance quality",
        "Enhances decision-making",
        "Encourages participation",
        "Builds long-term sustainability",
      ]}
      image1={imgOffer}
      image2={imgHelps}
    />
  );
}
