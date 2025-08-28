import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import all components and pages from both versions
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import FirstAidPage from './pages/FirstAidPage';
import ReportIncidentPage from './pages/ReportIncidentPage';
import IncidentListPage from './pages/IncidentListPage'; // <-- Added from the simpler version
import AwarenessHubPage from './pages/AwarenessHubPage';
import DashboardPage from './pages/DashboardPage';
import TelemedicinePage from './pages/TelemedicinePage';
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            {/* All routes from both files are now included */}
            <Route path="/" element={<HomePage />} />
            <Route path="/first-aid" element={<FirstAidPage />} />
            <Route path="/report" element={<ReportIncidentPage />} />
            <Route path="/incidents" element={<IncidentListPage />} /> {/* <-- Route for the new page */}
            <Route path="/awareness" element={<AwarenessHubPage />} />
            <Route path="/telemedicine" element={<TelemedicinePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;