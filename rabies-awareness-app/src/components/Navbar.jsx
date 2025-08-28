// src/components/Navbar.jsx
import { Link, NavLink } from 'react-router-dom';
import { Dog } from 'lucide-react';

const Navbar = () => {
  // A function to determine the style of the link (active or inactive)
  const linkClass = ({ isActive }) =>
    isActive
      // Style for the active link: white text with a blue bottom border
      ? 'text-white border-b-2 border-blue-500 pb-2'
      // Style for inactive links: semi-transparent, turns white on hover
      : 'text-slate-400 hover:text-white border-b-2 border-transparent pb-2 transition-colors duration-300';

  return (
    // Navbar container: darker background, subtle bottom border, and a shadow
    <nav className="bg-slate-900 shadow-lg border-b border-slate-700">
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative flex items-center justify-between h-20">

          {/* Logo and Brand Name with a subtle hover effect */}
          <div className="shrink-0 flex items-center">
            <Link 
              to="/" 
              className="flex items-center text-white transition-transform duration-300 hover:scale-105"
            >
              <Dog className="h-9 w-9 mr-3 text-blue-400" />
              <span className="font-bold text-2xl tracking-wider">BiteRight</span>
            </Link>
          </div>

          {/* Navigation Links with updated styling and spacing */}
          <div className="flex items-center space-x-8 font-medium text-lg">
            <NavLink to="/" className={linkClass}>Home</NavLink>
            <NavLink to="/first-aid" className={linkClass}>First-Aid</NavLink>
            <NavLink to="/report" className={linkClass}>Report Incident</NavLink>
            <NavLink to="/awareness" className={linkClass}>Awareness Hub</NavLink>
            <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;