import { Phone, CheckCircle } from "lucide-react";

import imgVivek from "figma:asset/636bcc671656e2ad8c08f86e1b7e036446b22780.png";
import imgNarottam from "figma:asset/cebea38d5cd366a7aa723a76c7542384ac1fa531.png";
import imgAnil from "figma:asset/23c983f760489cb68a14d9941cb8f056e290f392.png";
import imgVarsha from "figma:asset/34415c4bbc1ba5f58aa48c6da4093038584059ca.png";
import imgAkash from "figma:asset/9eba4a7e426fab01244dae1f7e397b5280b1603c.png";
import imgVipul from "figma:asset/58d5abea44d468c87ae84b1bcfa3013df5f8f814.png";
import imgUdit from "figma:asset/4ab9d5b0dfab452029bb7f3a32c45c3d8c21c282.png";

interface TeamMember {
  name: string;
  role: string;
  description: string;
  contact?: string;
  ngo?: string;
  image: string;
  imageLeft?: boolean;
}

const teamMembers: TeamMember[] = [
  {
    name: "Vivek Kumar Singh",
    role: "Co-Founder & Director",
    description:
      "Provides strategic direction and leadership in governance and improvements and development. Drives the overall vision and policy framework of NIVARAN.",
    contact: "+91 99119 73990",
    ngo: "+91 98118 12124",
    image: imgVarsha,
    imageLeft: true,
  },
  {
    name: "Narottam Kumar Gupta",
    role: "Co-Founder & Managing Director",
    description:
      "Oversees operations and drives implementation of governance frameworks throughout communities. Ensures day-to-day management and stakeholder engagement.",
    contact: "+91 83769 09630",
    ngo: "+91 98118 12124",
    image: imgNarottam,
    imageLeft: false,
  },
  {
    name: "Prof. (Dr.) Anil Dawra, IPS (Retd.)",
    role: "Co-Founder & Director",
    description:
      "Brings extensive experience in public administration, law enforcement, and governance advisory. Provides mentorship, policy guidance, and institutional credibility.",
    contact: "+91 96543 57576",
    ngo: "+91 98118 12124",
    image: imgAkash,
    imageLeft: true,
  },
  {
    name: "Varsha",
    role: "Co-Founder & Research Analyst",
    description:
      "Leads research initiatives and contributes to policy development and analytical reports. Focuses on data-driven insights that support governance improvements.",
    contact: "+91 88607 41250",
    ngo: "+91 98118 12124",
    image: imgVivek,
    imageLeft: false,
  },
  {
    name: "Akash",
    role: "Co-Founder & Research Analyst",
    description:
      "Supports research, data analysis, and project development across governance programmes. Works on community outreach and engagement strategies.",
    contact: "+91 99535 30855",
    ngo: "+91 98118 12124",
    image: imgUdit,
    imageLeft: true,
  },
  {
    name: "Prof. Vipul Gaur",
    role: "Legal Advisor & Research Lead",
    description:
      "Provides legal expertise and leads research tied to advisory for governance and compliance. Guides the legal framework and academic research of the foundation.",
    contact: "+91 99901 23879",
    ngo: "+91 98118 12124",
    image: imgAnil,
    imageLeft: false,
  },
  {
    name: "Adv. Udit Chaturvedi",
    role: "Legal Advisor",
    description:
      "Advocate Udit Chaturvedi is associated with our organization as Legal Advisor guiding our ongoing regulatory/statutory matters.",
    contact: "+91 99682 11658",
    ngo: "+91 98118 12124",
    image: imgVipul,
    imageLeft: true,
  },
];

function TeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 items-center py-8 border-b border-gray-100 last:border-0">
      <div className={`${!member.imageLeft ? "md:order-2" : ""}`}>
        <img
          src={member.image}
          alt={member.name}
          className="w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-xl object-cover shadow-md mx-auto md:mx-0"
        />
      </div>
      <div className={`${!member.imageLeft ? "md:order-1" : ""}`}>
        <h3 className="text-lg md:text-xl font-bold text-gray-900">{member.name}</h3>
        <p className="text-amber-600 text-sm font-semibold mt-1 mb-3">{member.role}</p>
        <p className="text-gray-600 text-sm leading-relaxed mb-3">{member.description}</p>
        {member.contact && (
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Phone size={12} className="text-amber-500" />
              <span>Phone: {member.contact}</span>
            </div>
            {member.ngo && (
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Phone size={12} className="text-amber-500" />
                <span>NGO: {member.ngo}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Team() {
  return (
    <div>
      {/* Header */}
      <section className="bg-[#FFF8ED] py-12 md:py-16 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Team</h1>
          <p className="text-gray-600 text-sm md:text-base">
            A collective of legal experts, governance professionals, and community leaders working towards transparent and accountable residential ecosystems.
          </p>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-10 md:py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 text-center mb-8">Our Leadership</h2>
          <div>
            {teamMembers.map((member) => (
              <TeamMemberCard key={member.name} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Approach to Leadership */}
      <section className="py-12 md:py-16 bg-[#FFF8ED]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-4">Our Approach to Leadership</h2>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed text-center mb-6">
            Our team operates with a strong emphasis on collaboration, accountability, and public interest. By combining legal expertise with governance insight, we ensure that every initiative is grounded in fairness, transparency, and long-term impact.
          </p>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed text-center">
            We believe that effective leadership in community governance requires not just expertise, but also a deep understanding of the needs and challenges faced by residents.
          </p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "Collaboration", desc: "Working together across disciplines for better outcomes" },
              { label: "Accountability", desc: "Transparent decision-making at every level" },
              { label: "Long-term Impact", desc: "Building systems that last beyond individual engagements" },
            ].map((item) => (
              <div key={item.label} className="bg-white rounded-xl p-5 shadow-sm text-center">
                <div className="w-10 h-10 rounded-full mx-auto mb-3 flex items-center justify-center" style={{ background: "#FFF0D0" }}>
                  <CheckCircle size={18} style={{ color: "#E6A020" }} />
                </div>
                <h4 className="font-semibold text-gray-900 text-sm mb-1">{item.label}</h4>
                <p className="text-gray-500 text-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}