import { useState, useEffect } from 'react';
import { getActiveSectors } from '../services/sectorService';

const useActiveSectors = () => {
    const [sectors, setSectors] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchSectors = async () => {
            try {
                const data = await getActiveSectors();
                setSectors(data);
            } catch (err) {
                setError(
                    err.response?.data?.message || 'Erreur lors du chargement des secteurs'
                );
            } finally {
                setIsLoading(false);
            }
        };

        fetchSectors();
    }, []);

    return { sectors, isLoading, error };
};

export default useActiveSectors;