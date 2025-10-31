
import React from 'react';
import Card from '../ui/Card';

const ActivitiesPage: React.FC = () => {
  const events = [
    { title: "Annual Sports Day", date: "December 14, 2024", image: "https://picsum.photos/400/300?random=30" },
    { title: "Science Exhibition", date: "November 22, 2024", image: "https://picsum.photos/400/300?random=31" },
    { title: "Cultural Fest 'Sanskriti'", date: "January 25, 2025", image: "https://picsum.photos/400/300?random=32" },
    { title: "Parent-Teacher Meetings", date: "Ongoing", image: "https://picsum.photos/400/300?random=33" },
    { title: "Inter-School Debate", date: "October 18, 2024", image: "https://picsum.photos/400/300?random=34" },
    { title: "Annual Day Celebrations", date: "February 15, 2025", image: "https://picsum.photos/400/300?random=35" },
  ];

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-blue-800 mb-4">Activities & Events</h1>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
          Learning extends beyond classrooms. We host a variety of events and activities throughout the year to ensure the all-round development of our students.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map(event => (
            <Card key={event.title} className="group">
              <div className="overflow-hidden">
                 <img src={event.image} alt={event.title} className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="p-6">
                <p className="text-sm font-semibold text-orange-500 mb-1">{event.date}</p>
                <h2 className="text-xl font-bold text-blue-800">{event.title}</h2>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActivitiesPage;
