import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinkClasses = "px-4 py-2 text-lg hover:text-brand-gold transition-colors duration-300";
  const activeNavLinkClasses = "text-brand-gold font-bold";

  return (
    <header className="bg-white/80 text-brand-dark-text shadow-md sticky top-0 z-50 backdrop-blur-sm border-b border-gray-200">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink to="/" className="text-2xl font-bold">
          <span className="text-brand-gold font-black">PNX</span> <span className="font-semibold text-brand-primary">للتمور</span>
        </NavLink>
        <nav className="hidden md:flex items-center space-x-4 space-x-reverse">
          <NavLink to="/" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`}>
            الرئيسية
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`}>
            المنتجات
          </NavLink>
          <NavLink to="/benefits" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`}>
            الفوائد
          </NavLink>
        </nav>
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="focus:outline-none text-brand-primary">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-white">
          <nav className="flex flex-col items-center py-4">
            <NavLink to="/" onClick={() => setIsMenuOpen(false)} className={({ isActive }) => `${navLinkClasses} w-full text-center ${isActive ? activeNavLinkClasses : ''}`}>
              الرئيسية
            </NavLink>
            <NavLink to="/products" onClick={() => setIsMenuOpen(false)} className={({ isActive }) => `${navLinkClasses} w-full text-center ${isActive ? activeNavLinkClasses : ''}`}>
              المنتجات
            </NavLink>
            <NavLink to="/benefits" onClick={() => setIsMenuOpen(false)} className={({ isActive }) => `${navLinkClasses} w-full text-center ${isActive ? activeNavLinkClasses : ''}`}>
              الفوائد
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;