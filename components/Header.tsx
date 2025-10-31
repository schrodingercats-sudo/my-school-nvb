
import React, { useState } from 'react';
import { Page, NavItem } from '../types';
import { NAV_ITEMS } from '../constants';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);

  const LighthouseIcon: React.FC<{className?: string}> = ({className}) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L9 9H15L12 2Z" />
      <path d="M4 21H20" />
      <path d="M6 18H18" />
      <path d="M8 15H16" />
      <path d="M10 12H14" />
      <path d="M3 10L6 21" />
      <path d="M21 10L18 21" />
      <path d="M2 9.5H7" />
      <path d="M17 9.5H22" />
    </svg>
  );

  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    setOpenMobileMenu(null);
  }

  const NavContent = ({ isMobile = false }: { isMobile?: boolean }) => (
    <>
      {NAV_ITEMS.map((item) => (
        <div key={item.label} className={isMobile ? 'w-full text-center' : 'relative group'}>
          <button
            onClick={() => {
              if (isMobile && item.subItems) {
                setOpenMobileMenu(openMobileMenu === item.label ? null : item.label);
              } else {
                handleNavClick(item.label);
              }
            }}
            className={`px-4 py-2 text-sm font-medium transition-colors duration-300 w-full flex justify-center items-center ${
              currentPage === item.label ? 'text-orange-500' : 'text-gray-700 hover:text-orange-500'
            }`}
            aria-haspopup={!!item.subItems}
            aria-expanded={isMobile ? openMobileMenu === item.label : undefined}
          >
            {item.label}
            {item.subItems && (
              <svg className={`w-4 h-4 ml-1 transform transition-transform ${isMobile && openMobileMenu === item.label ? 'rotate-180' : 'rotate-0'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            )}
          </button>
          {item.subItems && (
            <>
              {/* Desktop Dropdown */}
              {!isMobile && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-48 bg-white rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 invisible group-hover:visible z-50">
                  {item.subItems.map(subItem => (
                     <button key={subItem.label} onClick={() => handleNavClick(subItem.label)} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-orange-500">
                      {subItem.label}
                    </button>
                  ))}
                </div>
              )}
              {/* Mobile Dropdown */}
              {isMobile && openMobileMenu === item.label && (
                <div className="pl-4 bg-gray-100 w-full">
                   {item.subItems.map(subItem => (
                     <button key={subItem.label} onClick={() => handleNavClick(subItem.label)} className="block w-full text-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-200 hover:text-orange-500">
                      {subItem.label}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      ))}
    </>
  );

  return (
    <header className="bg-white/80 backdrop-blur-lg shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center cursor-pointer" onClick={() => handleNavClick(Page.Home)}>
            <LighthouseIcon className="h-10 w-10 text-blue-800" />
            <div className="ml-3">
              <p className="text-xl font-bold text-blue-800">Narayan Vidyalaya</p>
              <p className="text-xs text-orange-500 font-medium tracking-wider">BHARUCH</p>
            </div>
          </div>
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center space-x-2">
            <NavContent />
          </nav>
          <div className="hidden lg:block">
            <button
              onClick={() => handleNavClick(Page.Admissions)}
              className="bg-orange-500 text-white px-5 py-2 rounded-full font-semibold hover:bg-orange-600 transition-colors"
            >
              Apply Online
            </button>
          </div>
          <div className="lg:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-700 hover:text-orange-500 focus:outline-none" aria-label="Toggle mobile menu" aria-expanded={isMenuOpen}>
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <nav aria-label="Mobile Navigation" className="lg:hidden bg-white border-t border-gray-200">
          <div className="pt-2 pb-3 space-y-1 flex flex-col items-center">
            <NavContent isMobile={true}/>
            <button
              onClick={() => handleNavClick(Page.Admissions)}
              className="w-11/12 mt-2 bg-orange-500 text-white px-5 py-2 rounded-full font-semibold hover:bg-orange-600 transition-colors"
            >
              Apply Online
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
