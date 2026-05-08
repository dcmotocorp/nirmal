import { ServicePageLayout } from "../components/ServicePageLayout";
import imgHero from "figma:asset/0e13754d712d6ac471e3a1c7daec81511ceba1b9.png";
import imgOffer from "figma:asset/62e14c3abbcc7b411c5ba570f493a5139889d74a.png";
import imgHelps from "figma:asset/1c7b8648efdb4bcfdca938cdb668ec1c16e7cf0e.png";

export default function GovernanceFinancialAudits() {
  return (
    <ServicePageLayout
      title="Governance & Financial Audits"
      subtitle="Bringing transparency and accountability to community operations. Transparent governance and financial clarity are essential for well-functioning residential communities. NIVARAN helps RWAs establish structured systems through audits and governance assessments."
      heroImage={imgHero}
      challenges="Many RWAs lack proper accounting systems, compliance checks, and audit mechanisms. This often leads to financial irregularities, mistrust, and inefficient operations. Without transparent systems, residents lose confidence in their managing committees, and governance becomes a source of conflict rather than community strength."
      whatWeOffer={[
        "Financial and maintenance audits",
        "Forensic audits (where required)",
        "Builder handover audits",
        "Infrastructure and service audits",
        "Governance restructuring frameworks",
      ]}
      howItHelps={[
        "Improves financial transparency",
        "Identifies risks and inefficiencies",
        "Strengthens governance systems",
        "Builds resident confidence",
      ]}
      image1={imgOffer}
      image2={imgHelps}
    />
  );
}
