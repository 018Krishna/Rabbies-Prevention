// src/pages/HomePage.jsx
import { Link } from 'react-router-dom';
import { ShieldCheck, TrendingUp, BookOpen, AlertTriangle } from 'lucide-react';

const FeatureCard = ({ icon, title, description, link, linkText }) => (
  <div className="bg-white p-6 rounded-lg shadow-lg text-center">
    <div className="flex justify-center mb-4">{icon}</div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-600 mb-4">{description}</p>
    <Link to={link} className="text-blue-600 hover:text-blue-800 font-semibold">
      {linkText} &rarr;
    </Link>
  </div>
);

const HomePage = () => {
  return (
    <div className="grow">
      {/* Hero Section */}
      <div className="bg-blue-600 text-white text-center py-20">
        <h1 className="text-5xl font-extrabold mb-4">Rabies Awareness & Early Response</h1>
        <p className="text-xl mb-8 max-w-2xl mx-auto">A data-driven platform to prevent rabies deaths by empowering citizens and healthcare providers.</p>
        <Link to="/first-aid" className="bg-white text-blue-600 font-bold py-3 px-8 rounded-full hover:bg-gray-200 transition duration-300">
          Get Instant First-Aid Guidance
        </Link>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<ShieldCheck size={48} className="text-green-500" />}
              title="Instant First-Aid"
              description="Step-by-step guidance for bite victims and nearest center locator."
              link="/first-aid"
              linkText="Learn More"
            />
            <FeatureCard
              icon={<AlertTriangle size={48} className="text-red-500" />}
              title="Crowd-Sourced Reporting"
              description="Report stray animal incidents in real-time for quicker community response."
              link="/report"
              linkText="Report Now"
            />
            <FeatureCard
              icon={<TrendingUp size={48} className="text-yellow-500" />}
              title="Dashboards & Analytics"
              description="Tools for NGOs and authorities to monitor patient inflow and hotspot trends."
              link="/dashboard"
              linkText="View Dashboard"
            />
            <FeatureCard
              icon={<BookOpen size={48} className="text-indigo-500" />}
              title="Awareness Hub"
              description="Access educational articles, videos, and quizzes to spread knowledge."
              link="/awareness"
              linkText="Explore Hub"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;