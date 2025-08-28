const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');

const app = express();
app.use(cors());
app.use(express.json());

const mongoUrl = 'mongodb://localhost:27017';
const client = new MongoClient(mongoUrl);
let db;

async function connectToDb() {
  try {
    await client.connect();
    db = client.db('rabiesAppDb'); // The database name
    console.log('Successfully connected to MongoDB!');
  } catch (error) {
    console.error('Failed to connect to MongoDB', error);
    process.exit(1);
  }
}

// --- API Endpoints ---

// GET: Fetch all incident reports
app.get('/api/incidents', async (req, res) => {
  try {
    const incidents = await db.collection('incidents').find({}).toArray();
    res.json(incidents);
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching incidents' });
  }
});

// POST: Save a new incident report
app.post('/api/incidents', async (req, res) => {
  try {
    const newIncident = {
      location: req.body.location,
      animalType: req.body.animalType,
      description: req.body.description,
      timestamp: new Date(),
    };
    const result = await db.collection('incidents').insertOne(newIncident);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: 'Server error while posting incident' });
  }
});

// GET: Fetch all data needed for the main dashboard
app.get('/api/dashboard-data', async (req, res) => {
  try {
    const incidents = await db.collection('incidents').find({}).toArray();
    // In a real app, vaccineStock would also be in the DB. We'll mock it for now.
    const vaccineStock = [
        { name: 'Rabipur', stockLevel: 85, status: 'High' },
        { name: 'Verorab', stockLevel: 45, status: 'Medium' },
        { name: 'Abhayrab', stockLevel: 15, status: 'Low' },
    ];

    const weeklyInflow = Array(7).fill(0);
    incidents.forEach(incident => {
      const day = new Date(incident.timestamp).getDay();
      weeklyInflow[day]++;
    });
    const patientInflowData = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, index) => ({
      name: day,
      patients: weeklyInflow[index]
    }));

    const dashboardStats = {
      totalIncidents: incidents.length,
      vaccinesAdministered: 89,
      activeAlerts: 5,
      hotspots: [{ name: 'City Park' }]
    };

    res.json({ dashboardStats, patientInflowData, vaccineStock });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch dashboard data' });
  }
});

// --- Start Server ---
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  connectToDb();
});