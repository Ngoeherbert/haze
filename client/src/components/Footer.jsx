import { Link } from "react-router-dom";
import { brandInfo, footerLinks } from "../assets/assets";
import ScrollReveal from "./ScrollReveal";
import Icon from "./Icon";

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

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-5 text-zinc-500">
            <a
              href="#instagram"
              aria-label="Instagram"
              className="hover:text-black transition"
            >
              <Icon name="share" size={16} />
            </a>

            <a
              href="#twitter"
              aria-label="X"
              className="hover:text-black transition"
            >
              <Icon name="share" size={15} />
            </a>

            <a
              href="#telegram"
              aria-label="Telegram"
              className="hover:text-black transition"
            >
              <Icon name="share" size={16} />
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
