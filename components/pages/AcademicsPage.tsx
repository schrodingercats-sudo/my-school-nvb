
import React from 'react';
import Card from '../ui/Card';

const AcademicsPage: React.FC = () => {
  const sections = [
    { name: 'Pre-Primary', grades: 'Nursery, Jr. KG, Sr. KG', description: 'A play-based curriculum focusing on foundational skills, creativity, and social development in a nurturing environment.', icon: '🧸' },
    { name: 'Primary Section', grades: 'Grades 1-5', description: 'Building strong fundamentals in core subjects through interactive and activity-based learning methods.', icon: '📚' },
    { name: 'Middle School', grades: 'Grades 6-8', description: 'Encouraging critical thinking and exploration, preparing students for the academic challenges of high school.', icon: '🧠' },
    { name: 'Secondary School', grades: 'Grades 9-10', description: 'A comprehensive curriculum aligned with board standards, focusing on in-depth subject knowledge and exam preparation.', icon: '✍️' },
    { name: 'Senior Secondary', grades: 'Grades 11-12', description: 'Specialized streams in Science and Commerce, guiding students towards their future career paths.', icon: '🚀' },
  ];

  const teachingMethods = [
    { title: 'Child-Centric Approach', description: 'Our curriculum is designed around the student, fostering curiosity and a love for learning.'},
    { title: 'Activity-Based Learning', description: 'We believe in learning by doing, with hands-on projects and experiments.'},
    { title: 'Technology Integration', description: 'Smart classrooms and digital resources are used to make learning engaging and effective.'},
    { title: 'Continuous Assessment', description: 'Regular assessments and feedback help track progress and provide personalized support.'},
  ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-blue-800 mb-4">Our Academic Program</h1>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
          We provide a comprehensive and balanced educational experience from pre-primary to senior secondary, designed to foster intellectual curiosity and a love for learning.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sections.map(section => (
            <Card key={section.name} className="flex flex-col p-6 text-center">
                <div className="text-5xl mb-4">{section.icon}</div>
                <h2 className="text-2xl font-bold text-blue-800">{section.name}</h2>
                <p className="text-sm font-semibold text-orange-500 mb-4">{section.grades}</p>
                <p className="text-gray-600">{section.description}</p>
            </Card>
          ))}
           <Card className="md:col-span-2 lg:col-span-1 flex flex-col p-6 text-center bg-blue-800 text-white justify-center">
                <h2 className="text-2xl font-bold">Holistic Development</h2>
                <p className="mt-2">Our curriculum is enriched with co-curricular activities like music, arts, drama, and debate to ensure the all-round development of students.</p>
            </Card>
        </div>

        <div className="mt-20">
            <h2 className="text-3xl font-bold text-center text-blue-800 mb-12">Teaching Methodology & Assessment</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {teachingMethods.map(method => (
                    <Card key={method.title} className="p-6 bg-white">
                        <h3 className="text-xl font-bold text-orange-500 mb-2">{method.title}</h3>
                        <p className="text-gray-600">{method.description}</p>
                    </Card>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default AcademicsPage;
