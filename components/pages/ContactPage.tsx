
import React from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const ContactPage: React.FC = () => {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-blue-800 mb-12">Get In Touch</h1>
        <div className="grid lg:grid-cols-2 gap-12">
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-blue-800 mb-4">Contact Form</h2>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" id="name" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500"/>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                <input type="email" id="email" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500"/>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                <textarea id="message" rows={4} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500"></textarea>
              </div>
              <Button type="submit" variant="primary">Send Message</Button>
            </form>
          </Card>
          <div className="space-y-8">
             <Card className="p-8 bg-blue-50">
                <h2 className="text-2xl font-bold text-blue-800 mb-4">Contact Information</h2>
                 <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start"><span className="text-orange-500 mr-3 mt-1">📍</span><span>Narayan Nagar-2, Shaktinath Area, Bharuch, 392001, Gujarat, India</span></li>
                    <li className="flex items-start"><span className="text-orange-500 mr-3 mt-1">📞</span><span>0264226218</span></li>
                    <li className="flex items-start"><span className="text-orange-500 mr-3 mt-1">✉️</span><span>narayanvidyalaya2@gmail.com</span></li>
                    <li className="flex items-start"><span className="text-orange-500 mr-3 mt-1">⏰</span><span>Mon - Fri: 9:00 AM - 4:00 PM</span></li>
                 </ul>
             </Card>
             <div>
                <h2 className="text-2xl font-bold text-blue-800 mb-4">Our Location</h2>
                <div className="aspect-w-16 aspect-h-9 rounded-xl overflow-hidden shadow-lg">
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3701.1234567890123!2d72.98123456789012!3d21.701234567890123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395f87b8b4000001%3A0x3f5c3a3b0a7a0b8a!2sNarayan%20Vidyalaya!5e0!3m2!1sen!2sin!4v1625234567890!5m2!1sen!2sin" 
                        width="100%" 
                        height="100%" 
                        style={{border:0}} 
                        allowFullScreen={true}
                        loading="lazy"
                        title="Google Map of Narayan Vidyalaya"
                    ></iframe>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
