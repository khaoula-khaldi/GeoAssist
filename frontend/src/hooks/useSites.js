import { useState, useEffect, useCallback } from 'react';
import { getMySites } from '../services/siteService';

const useSites = () => {
    const [sites, setSites] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchSites = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);

            const data = await getMySites();
            setSites(Array.isArray(data) ? data : []);

        } catch (err) {
            setError(
                err.response?.data?.message || 'Erreur lors du chargement des sites'
            );
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchSites();
    }, [fetchSites]);

    return { sites, isLoading, error, refetch: fetchSites };
};

export default useSites;