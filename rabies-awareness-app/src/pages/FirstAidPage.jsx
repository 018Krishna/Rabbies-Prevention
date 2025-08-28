// src/pages/FirstAidPage.jsx
import { useState } from 'react';
import { firstAidSteps } from '../data/mockData';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import MapComponent from '../components/MapComponent';

// Mock data for user's location and vaccination centers
// In a real app, userLocation would come from the Geolocation API
// and centers would be fetched from your backend.
const userLocation = { lat: 28.6139, lng: 77.2090 }; // Central Delhi
const vaccinationCenters = [
  { name: 'Safdarjung Hospital', position: [28.5701, 77.2084], type: 'hospital' },
  { name: 'AIIMS, New Delhi', position: [28.5663, 77.2104], type: 'hospital' },
  { name: 'Ram Manohar Lohia Hospital', position: [28.6256, 77.2023], type: 'hospital' },
];

const FirstAidPage = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < firstAidSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep + 1);
    }
  };

  const step = firstAidSteps[currentStep];

  // Prepare markers for the map
  const mapMarkers = [
    { position: [userLocation.lat, userLocation.lng], popupText: "Your Location", type: 'user' },
    ...vaccinationCenters.map(center => ({
      position: center.position,
      popupText: center.name,
      type: 'hospital'
    }))
  ];

  return (
    <div className="grow container mx-auto p-8">
      <h1 className="text-4xl font-bold text-center mb-2">Immediate First-Aid for Animal Bites</h1>
      <p className="text-center text-gray-600 mb-8">Follow these steps carefully after a potential rabies exposure.</p>
      
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-xl p-8">
        <div className="flex items-center mb-6">
          <div className="text-5xl mr-4">{step.icon}</div>
          <div>
            <h2 className="text-2xl font-bold text-blue-700">{step.title}</h2>
          </div>
        </div>
        <p className="text-lg text-gray-700 leading-relaxed mb-8">{step.description}</p>
        
        <div className="flex justify-between items-center">
          <button 
            onClick={handlePrev} 
            disabled={currentStep === 0}
            className="flex items-center bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="mr-2 h-5 w-5" /> Previous
          </button>
          <span className="text-gray-600 font-semibold">
            Step {currentStep + 1} of {firstAidSteps.length}
          </span>
          <button 
            onClick={handleNext}
            disabled={currentStep === firstAidSteps.length - 1}
            className="flex items-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </div>
      
      {/* Map Section */}
      <div className="max-w-4xl mx-auto mt-12">
        <h2 className="text-3xl font-bold text-center mb-4">Nearby Vaccination Centers</h2>
        <MapComponent center={[userLocation.lat, userLocation.lng]} markers={mapMarkers} />
      </div>

    </div>
  );
};

export default FirstAidPage;