import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface FooterProps {
  siteName: string;
  text: string;
  links: Array<{ text: string; href: string; isExternal: boolean }>;
  contactInfo: {
    phone: string;
    email: string;
    address: string;
  };
  socialLinks: Array<{ text: string; href: string; isExternal: boolean }>;
  html: string;
}

const Footer: React.FC<FooterProps> = ({
  siteName,
  text,
  links,
  contactInfo,
  socialLinks,
  html,
}) => {
  return (
    <footer className="bg-brand-1 text-brand-2 py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12 md:gap-16">
          <div>
            <h3 className="text-brand-1 font-bold text-2xl mb-4">
              {siteName}
            </h3>
            <p className="text-brand-2 mb-6">{text}</p>
          </div>
          <div>
            <h4 className="text-brand-1 font-semibold text-xl mb-4">
              Quick Links
            </h4>
            <nav>
              <ul className="space-y-3">
                {links.map((link, index) => (
                  <li key={index}>
                    {link.isExternal ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-2 hover:text-brand-3 transition-colors duration-300"
                      >
                        {link.text}
                      </a>
                    ) : (
                      <Link
                        to={link.href}
                        className="text-brand-2 hover:text-brand-3 transition-colors duration-300"
                      >
                        {link.text}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div>
            <h4 className="text-brand-1 font-semibold text-xl mb-4">
              Contact Us
            </h4>
            <address className="not-italic mb-4">
              <p className="text-brand-2">{contactInfo.address}</p>
              <a
                href={`tel:${contactInfo.phone}`}
                className="text-brand-2 hover:text-brand-3 transition-colors duration-300"
              >
                {contactInfo.phone}
              </a>
              <br />
              <a
                href={`mailto:${contactInfo.email}`}
                className="text-brand-2 hover:text-brand-3 transition-colors duration-300"
              >
                {contactInfo.email}
              </a>
            </address>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-2 hover:text-brand-3 transition-colors duration-300"
                >
                  {link.text}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 sm:mt-12 md:mt-16 text-center text-brand-2">
          <div
            dangerouslySetInnerHTML={{
              __html: html,
            }}
          />
        </div>
      </div>
    </footer>
  );
}

export default Footer;