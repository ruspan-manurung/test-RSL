import React from "react";
import {
  Mail,
  Phone,
  Clock,
  MapPin,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
} from "lucide-react";

export default function ContactMapSection() {
  // 1. DATA CONFIGURATION
  const contactInfo = {
    // You can paste the "Embed a map" HTML src here from Google Maps
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.883307613666!2d106.7900743147688!3d-6.155872995543716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f66555555555%3A0x5555555555555555!2sJl.+Pluit+Timur+Raya%2C+Jakarta+Utara!5e0!3m2!1sen!2sid!4v1234567890",
    address:
      "Jl. Pluit Timur Raya, RT.10/RW.9, Pluit, Kec. Penjaringan, Jakarta Utara",
    email: "example@email.com",
    phone: "+62 812-0000-0000",
    hours: "09.00 – 17.00 WIB",
  };

  const socialLinks = [
    {
      icon: <Instagram size={18} />,
      href: "#",
      label: "Instagram",
      colorClass: "hover:bg-pink-600 hover:text-white",
    },
    {
      icon: <Facebook size={18} />,
      href: "#",
      label: "Facebook",
      colorClass: "hover:bg-blue-600 hover:text-white",
    },
    {
      icon: <Twitter size={18} />,
      href: "#",
      label: "Twitter",
      colorClass: "hover:bg-sky-500 hover:text-white",
    },
    {
      icon: <Linkedin size={18} />,
      href: "#",
      label: "LinkedIn",
      colorClass: "hover:bg-blue-700 hover:text-white",
    },
    {
      icon: <Youtube size={18} />,
      href: "#",
      label: "YouTube",
      colorClass: "hover:bg-red-600 hover:text-white",
    },
  ];

  return (
    // Uses 'surface-soft' (#f9fafb) to blend with the page background
    <section className="py-24 bg-surface-soft">
      <div className="max-w-6xl mx-auto px-6">
        {/* HEADER: Uses brand-primary (#1a3b8e) and border-accent (#fdd835) */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-brand-primary">
            Get in Touch
          </h2>
          <div className="h-1.5 w-16 bg-brand-accent mx-auto mt-4 rounded-full" />
        </div>

        {/* FLOATING CARD: Uses surface-base (#ffffff) and border-soft (#e5e7eb) */}
        <div className="bg-surface-base rounded-3xl shadow-xl shadow-gray-200/50 overflow-hidden flex flex-col lg:flex-row border border-border-soft">
          {/* LEFT: MAP */}
          <div className="lg:w-1/2 h-72 lg:h-auto min-h-[400px] relative bg-surface-soft">
            <iframe
              src={contactInfo.mapUrl}
              className="absolute inset-0 w-full h-full"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Office Location"
            ></iframe>
          </div>

          {/* RIGHT: CONTENT */}
          <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
            <div className="mb-8">
              {/* Using brand-primary for strong visual hierarchy */}
              <h3 className="text-2xl font-bold text-brand-primary mb-3">
                Are you close?
              </h3>
              <p className="text-text-secondary leading-relaxed">
                We'd love to hear from you. Stop by our office or reach out
                through our official channels.
              </p>
            </div>

            <div className="space-y-6">
              {/* Address Section */}
              <div className="flex items-start gap-4 group">
                {/* Icon Box: Uses brand-primary with low opacity for the bg, and brand-primary for icon */}
                <div className="p-3 rounded-xl bg-brand-primary/5 text-brand-primary shrink-0 mt-1 group-hover:bg-brand-primary group-hover:text-surface-base transition-colors duration-300">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-text-primary text-sm uppercase tracking-wider mb-1">
                    Our Location
                  </h4>
                  <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
                    {contactInfo.address}
                  </p>
                </div>
              </div>

              {/* Contact Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                {/* Email */}
                <div className="flex items-start gap-3 group">
                  <div className="p-2.5 rounded-lg bg-brand-primary/5 text-brand-primary shrink-0 group-hover:bg-brand-primary group-hover:text-surface-base transition-colors duration-300">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-text-primary text-xs uppercase tracking-wide mb-0.5">
                      Email
                    </h4>
                    <p className="text-text-secondary text-sm font-medium">
                      {contactInfo.email}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3 group">
                  <div className="p-2.5 rounded-lg bg-brand-primary/5 text-brand-primary shrink-0 group-hover:bg-brand-primary group-hover:text-surface-base transition-colors duration-300">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-text-primary text-xs uppercase tracking-wide mb-0.5">
                      Phone
                    </h4>
                    <p className="text-text-secondary text-sm font-medium">
                      {contactInfo.phone}
                    </p>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-center gap-3 pt-2 group">
                <div className="p-2.5 rounded-lg bg-brand-primary/5 text-brand-primary shrink-0 group-hover:bg-brand-primary group-hover:text-surface-base transition-colors duration-300">
                  <Clock size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-text-primary text-xs uppercase tracking-wide mb-0.5">
                    Office Hours
                  </h4>
                  <p className="text-text-secondary text-sm font-medium">
                    {contactInfo.hours}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media Divider */}
            <div className="mt-10 pt-8 border-t border-border-soft flex flex-wrap items-center gap-6">
              <span className="text-xs font-bold text-text-muted uppercase tracking-widest">
                Connect With Us
              </span>
              <div className="flex gap-2">
                {socialLinks.map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    aria-label={social.label}
                    // Base: surface-soft bg, text-muted. Hover: specific social color defined in data object
                    className={`w-10 h-10 flex items-center justify-center rounded-full bg-surface-soft text-text-muted border border-border-soft transition-all duration-300 hover:scale-110 hover:border-transparent hover:shadow-lg ${social.colorClass}`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
