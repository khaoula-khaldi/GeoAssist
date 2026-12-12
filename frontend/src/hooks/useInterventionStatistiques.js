
import { useState } from 'react';
import { getStatistiquesClient } from '../services/interventionService';

const useInterventionStatistiques = () => {
    const [statistiques, setStatistiques] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const fetchStatistiques = async (dateDebut, dateFin) => {
        try {
            setIsLoading(true);
            setError('');

            const data = await getStatistiquesClient(dateDebut, dateFin);
            setStatistiques(data);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Erreur lors du chargement des statistiques'
            );
        } finally {
            setIsLoading(false);
        }
    };

    return {
        statistiques,
        isLoading,
        error,
        fetchStatistiques
    };
};

export default useInterventionStatistiques;
