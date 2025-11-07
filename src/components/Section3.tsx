import React from 'react';
import { Link, NavLink } from 'react-router-dom';

// Component props interface - REQUIRED
interface Section3Props {
  heading: string;
  content: string;
  images: Array<{
    src: string;
    alt: string;
  }>;
  links: Array<{
    text: string;
    href: string;
  }>;
  id: string;
}

const Section3: React.FC<Section3Props> = ({
  heading,
  content,
  images,
  links,
  id,
}) => {
  return (
    <section
      id={id}
      className="bg-white py-16 md:py-24 px-4 md:px-8"
    >
      <div className="max-w-screen-xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12">
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-1 mb-4">
              {heading}
            </h2>
            <p className="text-brand-2 leading-relaxed">
              {content}
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              {links.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="inline-flex items-center px-4 py-2 rounded-md bg-brand-1 text-white hover:bg-brand-2 focus:outline-none focus:ring-2 focus:ring-brand-1 focus:ring-offset-2"
                >
                  {link.text}
                </a>
              ))}
            </div>
          </div>
          <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
            {images.map((image, index) => (
              <div
                key={index}
                className="bg-brand-3 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section3;