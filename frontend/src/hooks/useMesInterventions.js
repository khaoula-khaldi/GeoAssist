import { useState } from 'react';
import { getMesInterventions } from '../services/interventionService';

const useMesInterventions = () => {
    const [interventions, setInterventions] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const fetchMesInterventions = async (status = '') => {
        try {
            setIsLoading(true);
            setError('');

            const data = await getMesInterventions(status);
            setInterventions(data);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Erreur lors du chargement des interventions'
            );
        } finally {
            setIsLoading(false);
        }
    };

    return {
        interventions,
        isLoading,
        error,
        fetchMesInterventions
    };
};

export default useMesInterventions;