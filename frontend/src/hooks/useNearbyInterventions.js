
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

    return {
        interventions,
        isLoading,
        error,
        searchNearby
    };
};

export default useNearbyInterventions;
