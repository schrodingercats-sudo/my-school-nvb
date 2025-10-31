
import React, { useState } from 'react';
import { Page } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/pages/HomePage';
import AboutPage from './components/pages/AboutPage';
import AcademicsPage from './components/pages/AcademicsPage';
import AdmissionsPage from './components/pages/AdmissionsPage';
import FacilitiesPage from './components/pages/FacilitiesPage';
import ContactPage from './components/pages/ContactPage';
import StudentsPage from './components/pages/StudentsPage';
import ActivitiesPage from './components/pages/ActivitiesPage';
import Chatbot from './components/Chatbot';
import FacultyPage from './components/pages/FacultyPage';
import NewsPage from './components/pages/NewsPage';
import ParentsPage from './components/pages/ParentsPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);

  const renderPage = () => {
    switch (currentPage) {
      case Page.Home:
        return <HomePage setCurrentPage={setCurrentPage} />;
      case Page.AboutUs:
        return <AboutPage />;
      case Page.Academics:
        return <AcademicsPage />;
      case Page.Admissions:
        return <AdmissionsPage />;
      case Page.Facilities:
        return <FacilitiesPage />;
      case Page.Students:
        return <StudentsPage />;
      case Page.Activities:
        return <ActivitiesPage />;
      case Page.Faculty:
        return <FacultyPage />;
      case Page.News:
        return <NewsPage />;
      case Page.Parents:
        return <ParentsPage />;
      case Page.Contact:
        return <ContactPage />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer setCurrentPage={setCurrentPage} />
      <Chatbot />
    </div>
  );
};

export default App;
