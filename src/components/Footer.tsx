import { Sparkles } from "lucide-react";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Packages", href: "#packages" },
  { label: "Gallery", href: "#gallery" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Exterior Detailing",
  "Interior Detailing",
  "Paint Correction",
  "Ceramic Coating",
  "Engine Bay Cleaning",
  "PPF (Coming Soon)",
];

export default function Footer() {
  return (
    <footer className="relative border-t border-dark-800/50 bg-[#060606]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 group mb-4">
              {/* <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#0a0a0a]" />
              </div>
              <div>
                <span className="text-xl font-bold text-white tracking-tight">
                  Auto<span className="text-gold-400">Lux</span>
                </span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-dark-400">
                  Detailing Studio
                </span>
              </div> */}
            <img width={150} src="logo2.png" alt="" />

            </a>
            <p className="text-sm text-dark-400 leading-relaxed mt-4">
              Premium car detailing studio focused on restoration, protection,
              and showroom-level results.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-dark-400 font-medium mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-dark-300 hover:text-gold-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-dark-400 font-medium mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-sm text-dark-300">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-dark-400 font-medium mb-5">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="text-sm text-dark-300">
                📍 123 Premium Lane, Luxury District
              </li>
              <li className="text-sm text-dark-300">
                🕐 Open Daily: 9:00 AM – 7:00 PM
              </li>
              <li className="text-sm text-dark-300">📞 +1 (555) 123-4567</li>
              <li className="text-sm text-dark-300">
                ✉️ info@DETAILING LABdetailing.com
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-dark-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-dark-500">
            © {new Date().getFullYear()} DETAILING LAB Detailing Studio. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-xs text-dark-500 hover:text-gold-400 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs text-dark-500 hover:text-gold-400 transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
