// src/pages/ProfilePage.jsx
import { useState } from 'react';
import { userProfile } from '../data/mockData';
import { User, Award, Bell, Megaphone, BrainCircuit, HeartHandshake } from 'lucide-react';

const iconMap = { Megaphone, BrainCircuit, HeartHandshake };

const ProfilePage = () => {
  const [settings, setSettings] = useState(userProfile.notificationSettings);

  const handleToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    alert('In a real app, this setting would be saved to your account.');
  };

  return (
    <div className="flex-grow container mx-auto p-8 bg-gray-100">
      <h1 className="text-4xl font-bold mb-8 text-center">Your Community Profile</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center space-x-4">
              <User className="w-16 h-16 text-blue-500 bg-blue-100 p-3 rounded-full" />
              <div>
                <h2 className="text-2xl font-bold">{userProfile.name}</h2>
                <p className="text-lg font-semibold text-yellow-500 mt-1">{userProfile.points.toLocaleString()} Points</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-4 flex items-center"><Award className="mr-2 text-green-500"/> Badges Earned (Gamification)</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {userProfile.badges.map(badge => {
                const Icon = iconMap[badge.icon];
                return (
                  <div key={badge.name} className="text-center p-4 border rounded-lg hover:shadow-lg transition-shadow">
                    <Icon className="w-12 h-12 mx-auto text-green-500" />
                    <p className="font-semibold mt-2">{badge.name}</p>
                    <p className="text-xs text-gray-500">{badge.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4 flex items-center"><Bell className="mr-2 text-purple-500"/> Smart Notifications</h3>
          <p className="text-sm text-gray-500 mb-4">Get timely alerts for vaccinations and local health warnings.</p>
          <ul className="space-y-4">
            <li className="flex justify-between items-center">
              <span className="font-medium">Vaccination Reminders</span>
              <button onClick={() => handleToggle('vaccinationReminders')} className={`w-14 h-8 rounded-full p-1 transition ${settings.vaccinationReminders ? 'bg-blue-500' : 'bg-gray-300'}`}>
                <div className={`w-6 h-6 rounded-full bg-white transform transition ${settings.vaccinationReminders ? 'translate-x-6' : ''}`}></div>
              </button>
            </li>
            <li className="flex justify-between items-center">
              <span className="font-medium">Booster Dose Alerts</span>
              <button onClick={() => handleToggle('boosterDoseAlerts')} className={`w-14 h-8 rounded-full p-1 transition ${settings.boosterDoseAlerts ? 'bg-blue-500' : 'bg-gray-300'}`}>
                <div className={`w-6 h-6 rounded-full bg-white transform transition ${settings.boosterDoseAlerts ? 'translate-x-6' : ''}`}></div>
              </button>
            </li>
             <li className="flex justify-between items-center">
              <span className="font-medium">Local Hotspot Warnings</span>
              <button onClick={() => handleToggle('hotspotWarnings')} className={`w-14 h-8 rounded-full p-1 transition ${settings.hotspotWarnings ? 'bg-blue-500' : 'bg-gray-300'}`}>
                <div className={`w-6 h-6 rounded-full bg-white transform transition ${settings.hotspotWarnings ? 'translate-x-6' : ''}`}></div>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;