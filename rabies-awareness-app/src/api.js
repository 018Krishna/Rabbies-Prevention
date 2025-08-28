import axios from 'axios';
const API_URL = 'http://localhost:3001/api';

export const postIncident = (data) => axios.post(`${API_URL}/incidents`, data);
export const getIncidents = () => axios.get(`${API_URL}/incidents`);
export const getDashboardData = () => axios.get(`${API_URL}/dashboard-data`);