import axios from 'axios';
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';
export const fetchProperties = (params = {}) => axios.get(`${API_BASE}/api/properties`, { params }).then(res => res.data);
export const createProperty = (payload) => axios.post(`${API_BASE}/api/properties`, payload).then(res => res.data);
