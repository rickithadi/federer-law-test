import React from 'react';
import { Link, NavLink } from 'react-router-dom';

// Component props interface - REQUIRED
interface Section5Props {
  heading: string;
  content: string;
  images: Array<{ src: string; alt: string }>;
  links: Array<{ text: string; href: string }>;
  id: string;
}

const Section5: React.FC<Section5Props> = ({
  heading,
  content,
  images,
  links,
  id,
}) => {
  return (
    <section id={id} className="py-16 bg-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center">
          <h2 className="text-3xl font-bold text-brand-1 mb-4">{heading}</h2>
          <p className="text-brand-2 mb-8">{content}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {images.map((image, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg overflow-hidden"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-bold text-brand-1 mb-2">
                    {`Image ${index + 1}`}
                  </h3>
                  <p className="text-brand-2">{image.alt}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8">
            {links.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="inline-block bg-brand-1 text-white px-4 py-2 rounded-md mr-4 hover:bg-brand-2 focus:outline-none focus:ring-2 focus:ring-brand-3 focus:ring-opacity-50"
              >
                {link.text}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section5;