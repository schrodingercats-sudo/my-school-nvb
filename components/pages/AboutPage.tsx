
import React from 'react';
import Card from '../ui/Card';

const AboutPage: React.FC = () => {
    const coreValues = [
        { title: "Excellence", description: "Striving for the highest standards in academics and character.", icon: "⭐" },
        { title: "Integrity", description: "Upholding honesty, ethics, and a strong moral compass.", icon: "🤝" },
        { title: "Respect", description: "Fostering a community of mutual respect for all individuals.", icon: "❤️" },
        { title: "Innovation", description: "Embracing creativity and modern teaching methods.", icon: "💡" },
        { title: "Community", description: "Building strong partnerships between students, parents, and staff.", icon: "👨‍👩‍👧‍👦" },
        { title: "Holistic Growth", description: "Focusing on the all-round development of every child.", icon: "🌱" },
    ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center">
            <h1 className="text-4xl font-bold text-blue-800 mb-4">About Narayan Vidyalaya</h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">A legacy of educational excellence and a commitment to shaping future leaders.</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center my-16">
          <div>
            <h2 className="text-3xl font-semibold text-orange-500 mb-4">Our History</h2>
            <p className="text-gray-600 leading-relaxed">
              Founded over three decades ago, Narayan Vidyalaya Bharuch has grown from a humble beginning into a premier educational institution in the region. Our journey has been guided by a steadfast commitment to providing quality education and fostering an environment of holistic development. We have consistently achieved academic excellence while instilling strong moral and ethical values in our students.
            </p>
          </div>
          <Card className="p-0">
             <img src="https://picsum.photos/600/400?random=2" alt="School building" className="w-full h-full object-cover rounded-xl"/>
          </Card>
        </div>

        <div className="text-center mb-16 bg-white py-12 rounded-xl shadow-md">
          <h2 className="text-3xl font-semibold text-blue-800 mb-4">Our Vision & Mission</h2>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 px-4">
            <div className="p-6">
              <h3 className="text-2xl font-bold text-blue-800 mb-2">Vision</h3>
              <p className="text-gray-700">To be a center of educational excellence that nurtures knowledgeable, responsible, and compassionate global citizens who can contribute positively to society.</p>
            </div>
             <div className="p-6">
              <h3 className="text-2xl font-bold text-orange-500 mb-2">Mission</h3>
              <p className="text-gray-700">To provide a stimulating learning environment with a technological orientation, which maximizes individual potential and ensures students are well-equipped to meet the challenges of life.</p>
            </div>
          </div>
        </div>
        
        <div className="mb-16">
          <h2 className="text-3xl font-semibold text-center text-blue-800 mb-8">Our Core Values</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map(value => (
              <Card key={value.title} className="p-8 text-center bg-blue-50">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-blue-800 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
        
        <div>
          <h2 className="text-3xl font-semibold text-center text-blue-800 mb-8">Principal's Message</h2>
          <Card className="p-8 bg-white">
            <div className="flex flex-col md:flex-row items-center gap-8">
                <img src="https://picsum.photos/200/200?random=3" alt="Principal" className="w-32 h-32 rounded-full object-cover flex-shrink-0"/>
                <div>
                  <p className="text-gray-600 italic leading-relaxed">"Welcome to Narayan Vidyalaya! We believe that education is a transformative journey, and our dedicated team of educators is committed to guiding each student towards their full potential. We strive to create a safe, inclusive, and challenging environment where students can explore their passions, develop critical thinking skills, and become lifelong learners. We invite you to join our community and be a part of our tradition of excellence."</p>
                  <p className="text-right mt-4 font-bold text-blue-800">- Principal's Name</p>
                </div>
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
};

export default AboutPage;
