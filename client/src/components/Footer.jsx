import { Link } from "react-router-dom";
import { brandInfo, footerLinks } from "../assets/assets";
import ScrollReveal from "./ScrollReveal";

const Footer = () => {
  return (
    <footer className="w-full bg-footer border-t border-gray-200/70 pt-16 pb-10 px-auto mt-16">
      <ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14">
          {/* Brand Column */}
        <div className="md:col-span-5">
          <Link to="/" className="flex items-center gap-2">
            {brandInfo.logo ? (
              <img
                src={brandInfo.logo}
                alt={brandInfo.name}
                className="h-8 w-auto object-contain"
              />
            ) : (
              <>
                <span className="bg-brand text-white font-bold text-sm px-2 py-1 rounded-md leading-none">
                  {brandInfo.badgeText}
                </span>
                <span className="text-xl font-bold tracking-tight text-black">
                  {brandInfo.name}
                </span>
              </>
            )}
          </Link>

          <p className="mt-4 text-xs text-zinc-500 max-w-xs leading-relaxed">
            {brandInfo.tagline}
          </p>

          {/* Social Icons (Instagram, X, Telegram) */}
          <div className="flex items-center gap-4 mt-5 text-zinc-500">
            <a
              href="#instagram"
              aria-label="Instagram"
              className="hover:text-black transition"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            <a
              href="#twitter"
              aria-label="X"
              className="hover:text-black transition"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
              </svg>
            </a>

            <a
              href="#telegram"
              aria-label="Telegram"
              className="hover:text-black transition"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Links Columns */}
        <div className="md:col-span-7 grid grid-cols-3 gap-8">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-black">
              Company
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-zinc-500">
              {footerLinks.company.map((item) => (
                <li key={item.label}>
                  <Link to={item.path} className="hover:text-black transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-black">
              Support
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-zinc-500">
              {footerLinks.support.map((item) => (
                <li key={item.label}>
                  <Link to={item.path} className="hover:text-black transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-black">
              Legal
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-zinc-500">
              {footerLinks.legal.map((item) => (
                <li key={item.label}>
                  <Link to={item.path} className="hover:text-black transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      </ScrollReveal>

      {/* Bottom Copyright */}
      <div className="pt-8 border-t border-gray-200/70 text-center text-xs text-zinc-500">
        {brandInfo.copyright}
      </div>
    </footer>
  );
};

export default Footer;
