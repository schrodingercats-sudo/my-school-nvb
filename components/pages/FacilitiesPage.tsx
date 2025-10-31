
import React from 'react';
import Card from '../ui/Card';

const FacilitiesPage: React.FC = () => {
    const facilities = [
        { name: 'Spacious Classrooms', image: 'https://picsum.photos/400/300?random=10' },
        { name: 'Library', image: 'https://picsum.photos/400/300?random=11' },
        { name: 'Science Labs', image: 'https://picsum.photos/400/300?random=12' },
        { name: 'Computer Lab', image: 'https://picsum.photos/400/300?random=13' },
        { name: 'Playground', image: 'https://picsum.photos/400/300?random=14' },
        { name: 'Auditorium', image: 'https://picsum.photos/400/300?random=15' },
        { name: 'Cafeteria', image: 'https://picsum.photos/400/300?random=16' },
        { name: 'Medical Room', image: 'https://picsum.photos/400/300?random=17' },
    ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-blue-800 mb-4">Our Facilities</h1>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
          We provide a state-of-the-art infrastructure to support a conducive learning and growth environment for our students.
        </p>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {facilities.map(facility => (
                <Card key={facility.name} className="group">
                    <div className="relative">
                        <img src={facility.image} alt={facility.name} className="w-full h-48 object-cover"/>
                        <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-300"></div>
                        <h2 className="absolute bottom-4 left-4 text-white text-xl font-bold drop-shadow-lg">{facility.name}</h2>
                    </div>
                </Card>
            ))}
        </div>
      </div>
    </div>
  );
};

export default FacilitiesPage;
