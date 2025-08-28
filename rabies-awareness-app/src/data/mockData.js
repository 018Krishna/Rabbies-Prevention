// src/data/mockData.js

export const firstAidSteps = [
  {
    id: 1,
    title: "Step 1: Wash the Wound Immediately",
    description: "Wash the wound thoroughly with soap and running water for at least 15 minutes. This is the single most effective way to reduce the chance of infection.",
    icon: "💧",
  },
  {
    id: 2,
    title: "Step 2: Apply Antiseptic",
    description: "After washing, apply an antiseptic like povidone-iodine, alcohol, or another virus-killing agent to the wound to help kill any remaining virus.",
    icon: "⚕️",
  },
  {
    id: 3,
    title: "Step 3: Do Not Suture the Wound",
    description: "Leave the wound open. Do not apply stitches, bandages, or any dressing that closes the wound, as this can trap the virus inside.",
    icon: "🚫",
  },
  {
    id: 4,
    title: "Step 4: Seek Immediate Medical Attention",
    description: "Go to the nearest hospital or vaccination center immediately. A healthcare professional will assess the wound and start Post-Exposure Prophylaxis (PEP), which includes the rabies vaccine and, if needed, Rabies Immunoglobulin (RIG).",
    icon: "🏥",
  },
];

export const dashboardStats = {
  totalIncidents: 124,
  vaccinesAdministered: 89,
  activeAlerts: 5,
  hotspots: [
    { name: 'City Park', incidents: 12 },
    { name: 'Market Square', incidents: 8 },
    { name: 'Riverfront', incidents: 5 },
  ],
};

export const patientInflowData = [
    { name: 'Mon', patients: 4 },
    { name: 'Tue', patients: 3 },
    { name: 'Wed', patients: 6 },
    { name: 'Thu', patients: 5 },
    { name: 'Fri', patients: 8 },
    { name: 'Sat', patients: 11 },
    { name: 'Sun', patients: 7 },
];

export const awarenessArticles = [
  { id: 1, title: "What is Rabies and How is it Transmitted?", excerpt: "An overview of the rabies virus, its transmission cycle, and common carriers." },
  { id: 2, title: "The Importance of Pet Vaccination", excerpt: "Learn why vaccinating your dogs and cats is the first line of defense against rabies." },
  { id: 3, title: "Recognizing Symptoms in Animals and Humans", excerpt: "Key signs to watch for in potentially rabid animals and the progression of symptoms in humans." },
  { id: 4, title: "Post-Exposure Prophylaxis (PEP): What to Expect", excerpt: "A detailed guide on the life-saving treatment you receive after a potential exposure." },
];

export const rabiesQuiz = [
  {
    question: "What is the most common way rabies is transmitted to humans?",
    options: ["Contaminated food", "Mosquito bites", "Bite from an infected animal", "Airborne particles"],
    correctAnswer: 2,
  },
  {
    question: "What is the first and most crucial first-aid step after a potential rabies exposure?",
    options: ["Covering the wound immediately", "Washing the wound with soap and water for 15 minutes", "Applying a tourniquet", "Rushing to the pharmacy"],
    correctAnswer: 1,
  },
  {
    question: "Is rabies preventable in humans after an exposure?",
    options: ["No, it is always fatal", "Yes, with prompt medical treatment (PEP)", "Only if the animal was a dog", "Yes, by drinking herbal remedies"],
    correctAnswer: 1,
  },
];

export const userProfile = {
  name: 'Guest User',
  points: 1250,
  badges: [
    { name: 'Community Reporter', icon: 'Megaphone', description: 'Reported your first incident.' },
    { name: 'Awareness Champion', icon: 'BrainCircuit', description: 'Completed the awareness quiz.' },
    { name: 'Helping Hand', icon: 'HeartHandshake', description: 'Shared first-aid info 5 times.' },
  ],
  notificationSettings: {
    vaccinationReminders: true,
    boosterDoseAlerts: false,
    hotspotWarnings: true,
  }
};

export const telemedicineDoctors = [
  { id: 1, name: 'Dr. Priya Sharma', specialty: 'General Physician', available: true },
  { id: 2, name: 'Dr. Rohan Gupta', specialty: 'Infectious Disease Specialist', available: true },
  { id: 3, name: 'Dr. Anjali Mehta', specialty: 'Pediatrician', available: false },
];

export const vaccineStock = [
  { name: 'Rabipur', stockLevel: 85, status: 'High' },
  { name: 'Verorab', stockLevel: 45, status: 'Medium' },
  { name: 'Abhayrab', stockLevel: 15, status: 'Low' },
];

export const sponsors = [
    { name: 'PetCare Insurance', logo: 'ShieldCheck' },
    { name: 'HealthFirst Pharma', logo: 'HeartPulse' },
    { name: 'Govt. Health Initiative', logo: 'Landmark' },
    { name: 'SafePaws NGO', logo: 'Dog' },
];