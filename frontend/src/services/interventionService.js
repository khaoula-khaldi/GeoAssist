
import api from './api';

export const createIntervention = async (data) => {
    const response = await api.post('/interventions', data);
    return response.data.data;
};

export const getMyInterventions = async () => {
    const response = await api.get('/interventions');
    return response.data.data;
};
