// src/components/Footer.jsx
import { MessageSquare, Mic } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div>
            <p>&copy; 2025 BiteRight by Mahvish Pathan & Team. All rights reserved.</p>
            <p className="text-sm text-gray-400 mt-1">A platform for a safer community.</p>
          </div>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <a href="#" className="flex items-center text-gray-300 hover:text-white transition-colors">
              <MessageSquare className="mr-2 h-5 w-5"/>
              WhatsApp Chatbot
            </a>
            <a href="#" className="flex items-center text-gray-300 hover:text-white transition-colors">
              <Mic className="mr-2 h-5 w-5"/>
              Voice Assistance
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;