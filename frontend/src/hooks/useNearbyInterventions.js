
import { useState } from 'react';
import { getNearbyInterventions } from '../services/interventionService';

const useNearbyInterventions = () => {
    const [interventions, setInterventions] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const searchNearby = async (rayon) => {
        try {
            setIsLoading(true);
            setError('');

            const data = await getNearbyInterventions(rayon);

            setInterventions(Array.isArray(data) ? data : []);
        } catch (err) {
            setInterventions([]);

            setError(
                err.response?.data?.message ||
                'Erreur lors de la recherche des interventions.'
            );
        } finally {
            setIsLoading(false);
        }
    };

    const removeIntervention = (interventionId) => {
        setInterventions((prev) =>
            prev.filter((item) => item.id !== interventionId)
        );
    };
    return {
        interventions,
        isLoading,
        error,
        searchNearby,
        removeIntervention
    };
};

export default useNearbyInterventions;
