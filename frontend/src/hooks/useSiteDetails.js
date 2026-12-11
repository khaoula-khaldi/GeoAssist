
import { useState, useEffect } from 'react';
import { getSiteById } from '../services/siteService';

const useSiteDetails = (id) => {
    const [site, setSite] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchSite = async () => {
            try {
                setIsLoading(true);
                setError(null);

                const data = await getSiteById(id);
                setSite(data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    'Erreur lors du chargement du site'
                );
            } finally {
                setIsLoading(false);
            }
        };

        fetchSite();
    }, [id]);

    return { site, setSite, isLoading, error };
};

export default useSiteDetails;
