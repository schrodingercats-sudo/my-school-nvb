
import React from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const ParentsPage: React.FC = () => {
    const resources = [
        { title: "Pay Fees Online", description: "Securely pay school fees through our online portal.", icon: "💳", buttonText: "Pay Now" },
        { title: "View Report Cards", description: "Access your child's academic performance and progress reports.", icon: "📊", buttonText: "View Results" },
        { title: "Attendance Record", description: "Check your child's daily and monthly attendance.", icon: "🗓️", buttonText: "Check Attendance" },
        { title: "School Circulars", description: "Stay updated with the latest notices and announcements.", icon: "📢", buttonText: "Read Circulars" },
        { title: "Academic Calendar", description: "View important dates, holidays, and exam schedules.", icon: "📅", buttonText: "View Calendar" },
        { title: "Contact Teachers", description: "Communicate with teachers regarding your child's progress.", icon: "💬", buttonText: "Send Message" },
    ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-blue-800 mb-4">Parents' Corner</h1>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
          Your one-stop resource hub for all information related to your child's journey at Narayan Vidyalaya.
        </p>

        <Card className="p-8 mb-12 bg-blue-50 text-center">
            <h2 className="text-2xl font-bold text-blue-800 mb-2">Parent Portal Login</h2>
            <p className="text-gray-700 mb-4">Log in to access personalized information and services.</p>
            <Button variant="primary">Login to Portal</Button>
        </Card>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map(resource => (
                <Card key={resource.title} className="p-8 text-center flex flex-col">
                    <div className="text-5xl mb-4">{resource.icon}</div>
                    <h3 className="text-xl font-semibold text-blue-800 mb-2 flex-grow">{resource.title}</h3>
                    <p className="text-gray-600 mb-6">{resource.description}</p>
                    <Button variant="secondary">{resource.buttonText}</Button>
                </Card>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ParentsPage;
