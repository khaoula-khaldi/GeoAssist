
import api from './api';

export const createIntervention = async (data) => {
    const response = await api.post('/interventions', data);
    return response.data.data;
};

export const getMyInterventions = async () => {
    const response = await api.get('/interventions');
    return response.data.data;
};

export const getNearbyInterventions = async (rayon) => {
    const response = await api.get('/interventions/proches', {
        params: { rayon }
    });

    return response.data.data;
};

export const priseEnCharge = async (interventionId, rayon) => {
    const response = await api.patch(
        `/interventions/${interventionId}/prise-en-charge`,
        { rayon }
    );

    return response.data.data;
};

export const modifierStatut = async (interventionId, status) => {
    const response = await api.patch(
        `/interventions/${interventionId}/statut`,
        { status }
    );

    return response.data.data.intervention;
};


export const getStatistiquesClient = async (dateDebut, dateFin) => {
    const response = await api.get('/interventions/statistiques', {
        params: {dateDebut,dateFin}
    });

    return response.data.data.statistiques;
};
export const getMesInterventions = async (status = '') => {
    const response = await api.get('/interventions/mes-interventions', {
        params: status ? { status } : {}
    });

    return response.data.data.interventions;
};
