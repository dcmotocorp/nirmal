import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import imgHero from "figma:asset/e224fcf929b54997a7bda8656536163c7871d9e1.png";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    location: "",
    preferredContact: "",
    subject: "",
    organization: "",
    supportType: "",
    message: "",
    consent: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    try {
      const response = await fetch("https://formsubmit.co/ajax/nivaran@niwawatchfoundation.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          "First Name": formData.firstName,
          "Last Name": formData.lastName,
          Email: formData.email,
          Phone: formData.phone,
          Location: formData.location,
          "Preferred Contact": formData.preferredContact,
          Subject: formData.subject,
          Organization: formData.organization,
          "Support Type": formData.supportType,
          Message: formData.message,
          _subject: `Contact Form: ${formData.subject} – ${formData.firstName} ${formData.lastName}`,
          _captcha: "false",
        }),
      });
      const data = await response.json();
      if (data.success === "true" || data.success === true) {
        setSubmitStatus("success");
        setFormData({
          firstName: "", lastName: "", email: "", phone: "",
          location: "", preferredContact: "", subject: "",
          organization: "", supportType: "", message: "", consent: false,
        });
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* Hero Banner */}
      <div className="relative h-48 md:h-64 overflow-hidden">
        <img src={imgHero} alt="Contact NIVARAN" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-white text-3xl md:text-4xl font-bold">Contact Us</h1>
        </div>
      </div>

      {/* Contact Form */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Contact Us</h2>
            <p className="text-gray-500 text-sm mb-8">
              We value your inquiries and are committed to providing timely assistance. Whether you wish to collaborate, seek support, or learn more about our initiatives, please feel free to reach out to us.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Row 1: First Name, Last Name, Email */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    placeholder="First name"
                    className="w-full border-b border-gray-300 pb-2 text-sm text-gray-800 focus:outline-none focus:border-amber-500 bg-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    placeholder="Last name"
                    className="w-full border-b border-gray-300 pb-2 text-sm text-gray-800 focus:outline-none focus:border-amber-500 bg-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Email address"
                    className="w-full border-b border-gray-300 pb-2 text-sm text-gray-800 focus:outline-none focus:border-amber-500 bg-transparent"
                  />
                </div>
              </div>

              {/* Row 2: Phone, Location, Preferred Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Phone number"
                    className="w-full border-b border-gray-300 pb-2 text-sm text-gray-800 focus:outline-none focus:border-amber-500 bg-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Enter your Location (City/State)</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="City, State"
                    className="w-full border-b border-gray-300 pb-2 text-sm text-gray-800 focus:outline-none focus:border-amber-500 bg-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Preferred Contact Method *</label>
                  <select
                    name="preferredContact"
                    value={formData.preferredContact}
                    onChange={handleChange}
                    className="w-full border-b border-gray-300 pb-2 text-sm text-gray-500 focus:outline-none focus:border-amber-500 bg-transparent"
                  >
                    <option value="">Select method</option>
                    <option value="email">Email</option>
                    <option value="phone">Phone</option>
                    <option value="whatsapp">WhatsApp</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Subject, Organization, Support Type */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Subject / Purpose *</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full border-b border-gray-300 pb-2 text-sm text-gray-500 focus:outline-none focus:border-amber-500 bg-transparent"
                  >
                    <option value="">Select subject</option>
                    <option value="legal">Legal Assistance</option>
                    <option value="governance">Governance Audit</option>
                    <option value="policy">Policy Advocacy</option>
                    <option value="capacity">Capacity Building</option>
                    <option value="dispute">Dispute Resolution</option>
                    <option value="sustainability">Sustainability</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Organization Name (Optional)</label>
                  <input
                    type="text"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    placeholder="Your organization"
                    className="w-full border-b border-gray-300 pb-2 text-sm text-gray-800 focus:outline-none focus:border-amber-500 bg-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Type of Support Needed (Optional)</label>
                  <select
                    name="supportType"
                    value={formData.supportType}
                    onChange={handleChange}
                    className="w-full border-b border-gray-300 pb-2 text-sm text-gray-500 focus:outline-none focus:border-amber-500 bg-transparent"
                  >
                    <option value="">Select type</option>
                    <option value="consultation">Consultation</option>
                    <option value="training">Training</option>
                    <option value="audit">Audit</option>
                    <option value="mediation">Mediation</option>
                    <option value="partnership">Partnership</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Type your Message / Query here *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Write your message here..."
                  rows={4}
                  className="w-full border-b border-gray-300 pb-2 text-sm text-gray-800 focus:outline-none focus:border-amber-500 bg-transparent resize-none"
                />
              </div>

              {/* Consent */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  name="consent"
                  checked={formData.consent}
                  onChange={handleChange}
                  required
                  className="mt-1 accent-amber-500"
                />
                <label className="text-xs text-gray-600">
                  "I hereby consent to being contacted by the organization and agree to the use of my personal information in accordance with the Privacy Policy."
                </label>
              </div>

              {submitStatus === "success" && (
                <div className="rounded-md bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700">
                  Thank you! Your message has been sent. We will get back to you soon.
                </div>
              )}
              {submitStatus === "error" && (
                <div className="rounded-md bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                  Something went wrong. Please try again or email us directly at{" "}
                  <a href="mailto:nivaran@niwawatchfoundation.com" className="underline">nivaran@niwawatchfoundation.com</a>.
                </div>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-10 py-3 rounded-md font-semibold text-white text-sm hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ background: "#E6A020" }}
              >
                {isSubmitting ? "SENDING..." : "SUBMIT"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Locate Us */}
      <section className="py-12 md:py-16 bg-[#FFF8ED]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-10">Locate Us</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* Map */}
            <div className="rounded-xl overflow-hidden shadow-md">
              <iframe
                title="NIVARAN Office Location"
                src="https://maps.google.com/maps?q=Vipul+Belmonte+Golf+Course+Road+Sector+53+Gurgaon+Haryana+122011+India&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="320"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            {/* Contact Details */}
            <div className="bg-[#FFF0D0] rounded-xl p-6 md:p-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#E6A020" }}>
                  <MapPin size={18} className="text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1">Address</h4>
                  <p className="text-gray-600 text-sm">
                    T05/502, Vipul Belmonte, Golf Course Road, Sector 53, Gurgaon – 122011
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#E6A020" }}>
                  <Phone size={18} className="text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1">Contact</h4>
                  <p className="text-gray-600 text-sm">+91 9811812124 | 8860741250</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#E6A020" }}>
                  <Mail size={18} className="text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1">Email</h4>
                  <a
                    href="mailto:nivaran@niwawatchfoundation.com"
                    className="text-gray-600 text-sm hover:text-amber-600 transition-colors break-all"
                  >
                    nivaran@niwawatchfoundation.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
