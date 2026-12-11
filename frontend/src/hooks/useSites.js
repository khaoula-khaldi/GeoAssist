
import { useState, useEffect } from 'react';
import { getMySites } from '../services/siteService';

const useSites = () => {
    const [sites, setSites] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchSites = async () => {
            try {
                const data = await getMySites();
                setSites(Array.isArray(data) ? data : []);
            } catch (err) {
                setError(
                    err.response?.data?.message || 'Erreur lors du chargement des sites'
                );
            } finally {
                setIsLoading(false);
            }
        };

        fetchSites();
    }, []);

    return { sites, isLoading, error };
};

export default useSites;
