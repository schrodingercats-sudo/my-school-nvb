
import React from 'react';
import Card from '../ui/Card';

const FacultyPage: React.FC = () => {
    const faculty = [
        { name: "Dr. Anjali Sharma", title: "Principal", image: "https://picsum.photos/200/200?random=50" },
        { name: "Mr. Vikram Singh", title: "Vice-Principal", image: "https://picsum.photos/200/200?random=51" },
        { name: "Mrs. Priya Desai", title: "Head of Science Dept.", image: "https://picsum.photos/200/200?random=52" },
        { name: "Mr. Rajesh Kumar", title: "Head of Commerce Dept.", image: "https://picsum.photos/200/200?random=53" },
        { name: "Ms. Sunita Patel", title: "Head of Primary Section", image: "https://picsum.photos/200/200?random=54" },
        { name: "Mr. Amit Shah", title: "Sports Director", image: "https://picsum.photos/200/200?random=55" },
    ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-blue-800 mb-4">Our Faculty</h1>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
          Meet our team of dedicated and experienced educators who are the backbone of our institution, committed to nurturing the next generation of leaders.
        </p>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {faculty.map(member => (
                <Card key={member.name} className="p-6 text-center">
                    <img src={member.image} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover shadow-lg"/>
                    <h2 className="text-xl font-bold text-blue-800">{member.name}</h2>
                    <p className="text-orange-500 font-semibold">{member.title}</p>
                </Card>
            ))}
        </div>
      </div>
    </div>
  );
};

export default FacultyPage;
