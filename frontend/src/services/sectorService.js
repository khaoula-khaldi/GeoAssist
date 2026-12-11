import api from './api';

export const getActiveSectors = async () => {
    const response = await api.get('/secteurs');
    return response.data.data.sectors;
};
