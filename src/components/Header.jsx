// src/components/Header.jsx
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const { pathname } = useLocation();

  const navLink = (to, label) => (
    <Link
      to={to}
      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
        pathname === to
          ? "bg-blue-600 text-white"
          : "text-gray-700 hover:bg-blue-100"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Text Logo */}
        <Link to="/" className="text-2xl font-extrabold text-blue-600 tracking-tight">
          🍽 RecipeFinder
        </Link>

        {/* Navigation */}
        <nav className="flex gap-3">
          {navLink("/", "Home")}
          {navLink("/pakistani-recipes", "Pakistani")}

          {navLink("/favorites", "Favorites ❤️")}
        </nav>
      </div>
    </header>
  );
};

export default Header;
