
import React from 'react';
import Card from '../ui/Card';

const StudentsPage: React.FC = () => {
    const studentLife = [
        { title: "Student Council", description: "Developing leadership skills by giving students a voice in school affairs.", icon: "🧑‍⚖️" },
        { title: "Clubs & Societies", description: "From Science to Debate, students can explore their passions beyond the classroom.", icon: "🎨" },
        { title: "House System", description: "Fostering teamwork and healthy competition through inter-house events.", icon: "🏆" },
        { title: "Achievements", description: "Celebrating the academic, athletic, and artistic accomplishments of our students.", icon: "🌟" }
    ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-blue-800 mb-4">Student Life</h1>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
          At Narayan Vidyalaya, we believe in the holistic development of our students. Life on campus is vibrant, engaging, and full of opportunities to learn and grow.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {studentLife.map(item => (
                <Card key={item.title} className="p-8 text-center">
                    <div className="text-5xl mb-4">{item.icon}</div>
                    <h3 className="text-xl font-semibold text-blue-800 mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                </Card>
            ))}
        </div>
        
        <h2 className="text-3xl font-semibold text-center text-blue-800 mb-8">Student Showcase</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden shadow-lg">
                    <img src={`https://picsum.photos/300/300?random=${20 + i}`} alt={`Student work ${i+1}`} className="w-full h-full object-cover transition-transform hover:scale-110 duration-300"/>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default StudentsPage;
