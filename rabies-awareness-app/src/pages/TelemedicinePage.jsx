// src/pages/TelemedicinePage.jsx
import { telemedicineDoctors } from '../data/mockData';
import { Phone, Video } from 'lucide-react';

const TelemedicinePage = () => {
  const handleConsult = (doctorName) => {
    alert(`Booking a consultation with ${doctorName}. This feature would integrate with a real telemedicine provider.`);
  };

  return (
    <div className="flex-grow container mx-auto p-8">
      <h1 className="text-4xl font-bold text-center mb-2">Telemedicine Consultation</h1>
      <p className="text-center text-gray-600 mb-12">Connect with healthcare professionals for expert advice.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {telemedicineDoctors.map(doctor => (
          <div key={doctor.id} className="bg-white rounded-lg shadow-lg p-6 text-center transition-transform hover:-translate-y-2">
            <div className={`w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center ${doctor.available ? 'bg-green-100' : 'bg-gray-200'}`}>
              <Video className={`w-12 h-12 ${doctor.available ? 'text-green-500' : 'text-gray-500'}`} />
            </div>
            <h2 className="text-xl font-bold">{doctor.name}</h2>
            <p className="text-gray-600">{doctor.specialty}</p>
            <p className={`mt-2 font-semibold ${doctor.available ? 'text-green-600' : 'text-red-600'}`}>
              {doctor.available ? 'Available Now' : 'Currently Unavailable'}
            </p>
            <button
              onClick={() => handleConsult(doctor.name)}
              disabled={!doctor.available}
              className="mt-4 w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
            >
              <Phone className="mr-2 h-5 w-5" />
              Book Consultation
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TelemedicinePage;