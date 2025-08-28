import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getDashboardData } from '../api';
import { AlertTriangle, ShieldCheck, Activity, MapPin, Beaker, BrainCircuit, AlertCircle, Loader2 } from 'lucide-react';

const StatCard = ({ title, value, icon }) => (
  <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
    <div className="mr-4">{icon}</div>
    <div>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="text-3xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
);

const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getDashboardData();
        setData(response.data);
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getStockColor = (status) => {
    if (status === 'Low') return 'bg-red-100 text-red-800';
    if (status === 'Medium') return 'bg-yellow-100 text-yellow-800';
    return 'bg-green-100 text-green-800';
  };

  if (loading || !data) {
    return <div className="flex justify-center p-8"><Loader2 className="animate-spin h-10 w-10"/></div>;
  }

  const { dashboardStats, patientInflowData, vaccineStock } = data;

  return (
    <div className="flex-grow bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Analytics & Insights Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Incidents Reported" value={dashboardStats.totalIncidents} icon={<AlertTriangle className="h-10 w-10 text-red-500" />} />
        <StatCard title="Vaccines Administered" value={dashboardStats.vaccinesAdministered} icon={<ShieldCheck className="h-10 w-10 text-green-500" />} />
        <StatCard title="Active Alerts" value={dashboardStats.activeAlerts} icon={<Activity className="h-10 w-10 text-yellow-500" />} />
        <StatCard title="Top Hotspot" value={dashboardStats.hotspots[0].name} icon={<MapPin className="h-10 w-10 text-blue-500" />} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">Weekly Patient Inflow</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={patientInflowData}>
              <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis allowDecimals={false} /><Tooltip /><Legend /><Bar dataKey="patients" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4 flex items-center"><Beaker className="mr-2 text-indigo-500"/> Vaccine Stock Alerts</h2>
          {vaccineStock.find(v => v.status === 'Low') && <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-3 mb-4 rounded-md"><p className="font-bold flex items-center"><AlertCircle className="mr-2"/> Low Stock Warning!</p></div>}
          <ul className="space-y-3">
            {vaccineStock.map((vaccine) => <li key={vaccine.name} className="flex justify-between items-center"><span className="text-gray-700">{vaccine.name}</span><span className={`font-bold px-3 py-1 rounded-full text-sm ${getStockColor(vaccine.status)}`}>{vaccine.stockLevel}%</span></li>)}
          </ul>
        </div>
      </div>
    </div>
  );
};
export default DashboardPage;