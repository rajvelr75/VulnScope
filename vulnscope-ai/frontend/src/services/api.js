import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const analyzeProject = (formData) => {
    return api.post('/analyze/project', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
};

export const analyzeGithub = (repoUrl) => {
    return api.post('/analyze/github', { repoUrl });
};

export const getCve = (id) => api.get(`/cve/${id}`);
export const extractGav = (data) => api.post('/gav/extract', data);
export const calculateRisk = (findings) => api.post('/risk/score', { findings });
export const suggestFix = (data) => api.post('/fix/suggest', data);
export const queryAdk = (params) => api.get('/adk/query', { params });

export default api;
