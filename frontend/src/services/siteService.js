import api from './api';

export const getMySites = async () => {
    const response = await api.get('/sites');
    return response.data.data.sites;
};

export const getSiteById = async (id) => {
    const response = await api.get(`/sites/${id}`);
    return response.data.data.site;
};

export const createSite = async (siteData) => {
    const response = await api.post('/sites', siteData);
    return response.data.data.site;
};

export const updateSite = async (id, siteData) => {
    const response = await api.patch(`/sites/${id}`, siteData);
    return response.data.data;
};