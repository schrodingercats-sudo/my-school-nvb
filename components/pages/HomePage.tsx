
import React from 'react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { Page } from '../../types';

interface HomePageProps {
  setCurrentPage: (page: Page) => void;
}

const HomePage: React.FC<HomePageProps> = ({ setCurrentPage }) => {
  
  const stats = [
    { value: '30+', label: 'Years of Excellence' },
    { value: '2500+', label: 'Happy Students' },
    { value: '100+', label: 'Qualified Teachers' },
    { value: '99%', label: 'Pass Percentage' },
  ];

  const features = [
    { title: 'Smart Classrooms', description: 'Interactive learning with modern technology.', icon: '🎓' },
    { title: 'Modern Labs', description: 'State-of-the-art science and computer labs.', icon: '🔬' },
    { title: 'Sports Excellence', description: 'Developing champions in various sports.', icon: '🏅' },
    { title: 'Cultural Programs', description: 'Nurturing creativity and artistic talents.', icon: '🎭' },
    { title: 'Safe Environment', description: 'A secure and caring campus for all students.', icon: '🛡️' },
    { title: 'Transport Facility', description: 'Safe and reliable bus services across the city.', icon: '🚌' },
  ];

  const testimonials = [
    { name: 'R. Sharma', relation: 'Parent of Grade 8 Student', text: "The teachers at Narayan Vidyalaya are incredibly supportive. My child has shown tremendous growth both academically and personally." },
    { name: 'A. Patel', relation: 'Alumni, Class of 2018', text: "The foundation I received here was instrumental in my career success. The focus on values and discipline is unmatched." },
    { name: 'S. Khan', relation: 'Parent of Grade 3 Student', text: "Excellent facilities and a wonderful, nurturing environment. We are very happy with our decision to choose this school." },
  ];

  const newsItems = [
    { title: "Students Excel at State Science Fair", date: "Oct 28, 2025", category: "Academics" },
    { title: "Annual Sports Day A Grand Success", date: "Oct 25, 2025", category: "Events" },
    { title: "Our School Magazine 'Dhwani Ank' Released", date: "Oct 20, 2025", category: "Campus Life" },
  ];
  
  const upcomingEvents = [
    { day: "15", month: "NOV", title: "Inter-House Debate Competition" },
    { day: "22", month: "NOV", title: "Science Exhibition" },
    { day: "14", month: "DEC", title: "Annual Sports Festival" },
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-blue-800 text-white h-[60vh] md:h-[80vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(https://picsum.photos/1600/900?random=1)` }}></div>
        <div className="relative z-10 text-center p-4">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">Nurturing Excellence, Inspiring Futures</h1>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto drop-shadow-md">A Fountain of Knowledge where young minds blossom and leaders are made.</p>
          <div className="space-x-4">
            <Button variant="primary" onClick={() => setCurrentPage(Page.Admissions)}>Admissions Open</Button>
            <Button variant="outline" onClick={() => setCurrentPage(Page.Facilities)}>Virtual Tour</Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map(stat => (
              <div key={stat.label}>
                <p className="text-4xl md:text-5xl font-bold text-orange-500">{stat.value}</p>
                <p className="text-md text-gray-600 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-12">Why Choose Narayan Vidyalaya?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map(feature => (
              <Card key={feature.title} className="p-8 text-center">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-blue-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* News and Events Section */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2">
                    <h2 className="text-3xl font-bold text-blue-800 mb-8">Latest News</h2>
                    <div className="space-y-6">
                        {newsItems.map((item, index) => (
                            <Card key={index} className="p-4 sm:p-6 flex flex-col sm:flex-row items-center">
                                <div className="flex-grow">
                                    <span className="text-sm font-semibold text-orange-500">{item.category}</span>
                                    <h3 className="text-lg font-semibold text-blue-800 my-1">{item.title}</h3>
                                    <p className="text-sm text-gray-500">{item.date}</p>
                                </div>
                                <button className="mt-4 sm:mt-0 sm:ml-6 text-orange-500 font-semibold hover:text-orange-600">Read More &rarr;</button>
                            </Card>
                        ))}
                    </div>
                </div>
                <div>
                    <h2 className="text-3xl font-bold text-blue-800 mb-8">Upcoming Events</h2>
                    <Card className="p-6">
                      <ul className="space-y-4">
                        {upcomingEvents.map((event, index) => (
                          <li key={index} className="flex items-center">
                            <div className="text-center bg-orange-500 text-white rounded-lg p-2 w-16 flex-shrink-0">
                                <span className="block text-2xl font-bold">{event.day}</span>
                                <span className="block text-xs font-semibold">{event.month}</span>
                            </div>
                            <p className="ml-4 font-semibold text-blue-800">{event.title}</p>
                          </li>
                        ))}
                      </ul>
                    </Card>
                </div>
            </div>
        </div>
      </section>


      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-12">What Our Community Says</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8 flex flex-col bg-gray-50">
                <p className="text-gray-600 italic mb-6 flex-grow">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-blue-800">{testimonial.name}</p>
                  <p className="text-sm text-orange-500">{testimonial.relation}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Join Our Family?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">Explore our admissions process and take the first step towards a bright future for your child.</p>
          <Button variant="outline" onClick={() => setCurrentPage(Page.Admissions)}>Apply Now</Button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
