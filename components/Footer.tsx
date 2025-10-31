
import React from 'react';
import { Page } from '../types';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
  const socialLinks = [
    { name: 'Facebook', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>, href: '#' },
    { name: 'Twitter', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.588-7.52 2.588-.49 0-.974-.03-1.451-.086 2.679 1.729 5.86 2.746 9.283 2.746 10.7 0 16.58-9.205 16.23-17.387.955-.692 1.78-1.56 2.415-2.5z"/></svg>, href: '#' },
    { name: 'Instagram', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.012 3.584-.07 4.85c-.148 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.012-3.584.07-4.85c.148-3.225 1.664-4.771 4.919-4.919 1.266-.057 1.644-.069 4.85-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.947s-.014-3.667-.072-4.947c-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44-.645-1.44-1.441-1.44z"/></svg>, href: '#' },
    { name: 'YouTube', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>, href: '#' },
  ];
  return (
    <footer className="bg-blue-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-orange-400 mb-4">Narayan Vidyalaya</h3>
            <p className="text-gray-300 text-sm">Narayan Nagar-2, Shaktinath Area, Bharuch, 392001, Gujarat, India</p>
            <div className="flex space-x-4 mt-4">
              {socialLinks.map(link => (
                <a key={link.name} href={link.href} className="text-gray-300 hover:text-white" aria-label={link.name}>
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-orange-400 mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => setCurrentPage(Page.AboutUs)} className="text-gray-300 hover:text-white">About Us</button></li>
              <li><button onClick={() => setCurrentPage(Page.Admissions)} className="text-gray-300 hover:text-white">Admissions</button></li>
              <li><button onClick={() => setCurrentPage(Page.Academics)} className="text-gray-300 hover:text-white">Academics</button></li>
              <li><button onClick={() => setCurrentPage(Page.Contact)} className="text-gray-300 hover:text-white">Contact Us</button></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-orange-400 mb-4">Contact Info</h3>
             <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center"><svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg> 0264226218</li>
                <li className="flex items-center"><svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg> narayanvidyalaya2@gmail.com</li>
             </ul>
          </div>
           <div>
            <h3 className="text-lg font-semibold text-orange-400 mb-4">Newsletter</h3>
            <p className="text-gray-300 text-sm mb-3">Stay updated with our latest news and events.</p>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="flex">
                <input type="email" placeholder="Enter your email" className="w-full px-3 py-2 text-gray-800 rounded-l-md focus:outline-none" />
                <button type="submit" className="bg-orange-500 text-white px-4 py-2 rounded-r-md hover:bg-orange-600">Go</button>
              </div>
            </form>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-blue-800 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Narayan Vidyalaya Bharuch. All Rights Reserved. Reimagined with Gemini.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
