
import { useCallback, useEffect, useState } from 'react';

import { getMyIntervention } from '../services/technicienService';
import { modifierStatut } from '../services/interventionService';

const useMyIntervention = () => {
    const [intervention, setIntervention] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isUpdating, setIsUpdating] = useState(false);
    const [error, setError] = useState('');

    const fetchMyIntervention = useCallback(async () => {
        try {
            setIsLoading(true);
            setError('');

            const data = await getMyIntervention();
            setIntervention(data);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Erreur lors du chargement de votre intervention'
            );
        } finally {
            setIsLoading(false);
        }
    }, []);

    const updateStatut = async (status) => {
        if (!intervention) return;

        try {
            setIsUpdating(true);
            setError('');

            const updatedIntervention = await modifierStatut(
                intervention._id,
                status
            );

            setIntervention(updatedIntervention);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Erreur lors de la modification du statut'
            );
        } finally {
            setIsUpdating(false);
        }
    };

    useEffect(() => {
        fetchMyIntervention();
    }, [fetchMyIntervention]);

    return {
        intervention,
        isLoading,
        isUpdating,
        error,
        updateStatut,
        fetchMyIntervention
    };
};

export default useMyIntervention;
