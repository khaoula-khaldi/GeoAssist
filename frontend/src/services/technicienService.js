import api from './api';

export const updatePosition = async (geometry) => {
    const response = await api.patch('/techniciens/me/position', {
        geometry
    });

    return response.data.data;
};

export const updateDisponibilite = async (available) => {
    const response = await api.patch('/techniciens/me/disponibilite', {
        available
    });

    return response.data.data;
};

export const getMyPosition = async () => {
    const response = await api.get('/techniciens/me/position');
    return response.data.data;
};

export const getMyIntervention = async () => {
    const response = await api.get('/techniciens/me/intervention');
    return response.data.data.intervention;
};