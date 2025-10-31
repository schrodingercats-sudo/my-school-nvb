
import React, { useState } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const AdmissionsPage: React.FC = () => {
  const [step, setStep] = useState(1);

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div>
            <h3 className="text-xl font-semibold text-blue-800 mb-4">Step 1: Student Information</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <input placeholder="Full Name" className="w-full p-2 border rounded" />
              <input type="date" placeholder="Date of Birth" className="w-full p-2 border rounded" />
              <select className="w-full p-2 border rounded">
                <option>Select Gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>
              <select className="w-full p-2 border rounded">
                <option>Select Class to Apply</option>
                {[...Array(12)].map((_, i) => <option key={i}>{`Grade ${i+1}`}</option>)}
              </select>
              <div>
                <label className="text-sm text-gray-600">Student Photo</label>
                <input type="file" className="w-full p-1 border rounded" />
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div>
            <h3 className="text-xl font-semibold text-blue-800 mb-4">Step 2: Parent Information</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <input placeholder="Father's Name" className="w-full p-2 border rounded" />
              <input placeholder="Father's Occupation" className="w-full p-2 border rounded" />
              <input placeholder="Mother's Name" className="w-full p-2 border rounded" />
              <input placeholder="Mother's Occupation" className="w-full p-2 border rounded" />
              <input type="email" placeholder="Email Address" className="w-full p-2 border rounded" />
              <input type="tel" placeholder="Phone Number" className="w-full p-2 border rounded" />
            </div>
          </div>
        );
      case 3:
        return (
          <div>
            <h3 className="text-xl font-semibold text-blue-800 mb-4">Step 3: Document Upload</h3>
            <div className="space-y-3">
              <div>
                  <label className="text-sm text-gray-600">Birth Certificate</label>
                  <input type="file" className="w-full p-1 border rounded" />
              </div>
              <div>
                  <label className="text-sm text-gray-600">Previous School Report Card</label>
                  <input type="file" className="w-full p-1 border rounded" />
              </div>
              <div>
                  <label className="text-sm text-gray-600">Aadhar Card</label>
                  <input type="file" className="w-full p-1 border rounded" />
              </div>
            </div>
          </div>
        );
      case 4:
        return (
            <div className="text-center">
                <h3 className="text-2xl font-bold text-green-600 mb-4">Application Submitted!</h3>
                <p className="text-gray-700">Thank you for your interest in Narayan Vidyalaya. Our admissions team will review your application and contact you shortly.</p>
                <p className="mt-2 text-sm text-gray-500">Your Application ID is #NVB20251234.</p>
            </div>
        )
      default:
        return null;
    }
  };

  const totalSteps = 3;

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-blue-800 mb-4">Admissions 2025-26</h1>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
          Join the Narayan Vidyalaya family. We are excited to welcome new students who are eager to learn and grow with us.
        </p>
        
        <Card className="p-8 max-w-4xl mx-auto">
            <div className="mb-8">
                <div className="relative w-full h-2 bg-gray-200 rounded-full">
                    <div className="absolute top-0 left-0 h-2 bg-orange-500 rounded-full transition-all duration-500" style={{ width: `${(step -1) / totalSteps * 100}%`}}></div>
                </div>
                 <div className="flex justify-between mt-2 text-sm text-gray-600">
                    <span>Student Info</span>
                    <span>Parent Info</span>
                    <span>Documents</span>
                    <span>Submit</span>
                </div>
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); if(step <= totalSteps) setStep(s => s + 1)}}>
                {renderStep()}
                <div className="mt-8 flex justify-between">
                    <Button type="button" variant="secondary" onClick={() => setStep(s => Math.max(1, s-1))} disabled={step === 1 || step > totalSteps}>
                        Back
                    </Button>
                    <Button type="submit" variant="primary" disabled={step > totalSteps}>
                        {step === totalSteps ? 'Submit Application' : 'Next Step'}
                    </Button>
                </div>
            </form>
        </Card>

      </div>
    </div>
  );
};

export default AdmissionsPage;
