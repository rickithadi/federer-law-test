import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface HeaderProps {
  siteName: string;
  logo: any[];
  navigation: Array<{
    html: string;
    links: Array<{
      text: string;
      href: string;
    }>;
  }>;
  contactInfo: {
    phone: string;
    email: string;
  };
}

const Header: React.FC<HeaderProps> = ({
  siteName,
  logo,
  navigation,
  contactInfo,
}) => {
  return (
    <div className="sticky top-0 z-50 bg-brand-1 shadow-md">
      <div className="navbar container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="navbar-start">
          <Link to="/" className="btn btn-ghost normal-case text-xl text-brand-2">
            {siteName}
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {navigation[0].links.map((link, index) => (
              <li key={index}>
                <NavLink
                  to={link.href}
                  className={({ isActive }) =>
                    isActive
                      ? 'btn btn-ghost bg-brand-3 text-brand-1'
                      : 'btn btn-ghost text-brand-2 hover:bg-brand-3 hover:text-brand-1'
                  }
                >
                  {link.text}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="navbar-end">
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-brand-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </label>
            <ul
              tabIndex={0}
              className="menu menu-compact dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52 text-brand-1"
            >
              {navigation[0].links.map((link, index) => (
                <li key={index}>
                  <NavLink to={link.href} className="btn btn-ghost">
                    {link.text}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;