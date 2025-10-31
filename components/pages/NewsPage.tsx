
import React, 'react';
import Card from '../ui/Card';

const NewsPage: React.FC = () => {
  const newsItems = [
    { title: "Students Excel at State Science Fair", date: "Oct 28, 2025", category: "Academics", image: "https://picsum.photos/400/300?random=40" },
    { title: "Annual Sports Day A Grand Success", date: "Oct 25, 2025", category: "Events", image: "https://picsum.photos/400/300?random=41" },
    { title: "Our School Magazine 'Dhwani Ank' Released", date: "Oct 20, 2025", category: "Campus Life", image: "https://picsum.photos/400/300?random=42" },
    { title: "Defense Training Workshop Conducted", date: "Oct 15, 2025", category: "Campus Life", image: "https://picsum.photos/400/300?random=43" },
    { title: "Alumni Convention Inspires Students", date: "Oct 10, 2025", category: "Events", image: "https://picsum.photos/400/300?random=44" },
    { title: "Board Exam Toppers Felicitated", date: "Oct 05, 2025", category: "Academics", image: "https://picsum.photos/400/300?random=45" },
  ];

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-blue-800 mb-4">News & Media</h1>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
          Stay up-to-date with the latest happenings, achievements, and announcements from Narayan Vidyalaya Bharuch.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map(item => (
            <Card key={item.title} className="group flex flex-col">
              <div className="overflow-hidden">
                 <img src={item.image} alt={item.title} className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-sm font-semibold text-orange-500 mb-1">{item.category}</p>
                <h2 className="text-xl font-bold text-blue-800 flex-grow">{item.title}</h2>
                 <p className="text-sm text-gray-500 mt-2">{item.date}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
