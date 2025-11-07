import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface Section4Props {
  heading: string;
  content: string;
  images: Array<{ src: string; alt: string }>;
  links: Array<{ text: string; href: string }>;
  id: string;
}

const Section4: React.FC<Section4Props> = ({
  heading,
  content,
  images,
  links,
  id,
}) => {
  return (
    <section id={id} className="bg-white py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 lg:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-1 mb-4 md:mb-0">
            {heading}
          </h2>
          {links.length > 0 && (
            <div className="flex items-center space-x-4">
              {links.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="inline-flex items-center text-brand-2 hover:text-brand-1 transition-colors duration-300"
                  target={link.href.startsWith('http') ? '_blank' : '_self'}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : ''}
                >
                  <span className="mr-2">{link.text}</span>
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 10 10.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-lg overflow-hidden transition-shadow duration-300 hover:shadow-lg"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <p className="text-brand-2 font-medium mb-2">{content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Section4;