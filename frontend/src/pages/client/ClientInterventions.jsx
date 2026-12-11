
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { getMyInterventions } from '../../services/interventionService';
import InterventionCard from '../../components/interventions/InterventionCard';
import InterventionsMap from '../../components/interventions/InterventionsMap';

const ClientInterventions = () => {
    const [interventions, setInterventions] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchInterventions = async () => {
            try {
                const data = await getMyInterventions();

                setInterventions(Array.isArray(data) ? data : []);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    'Erreur lors du chargement des interventions.'
                );
            } finally {
                setIsLoading(false);
            }
        };

        fetchInterventions();
    }, []);

    if (isLoading) {
        return <p>Chargement des interventions...</p>;
    }

    if (error) {
        return <p className="text-red-600">{error}</p>;
    }

    return (
        <div className="space-y-6">

            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">
                    Mes interventions
                </h1>

                <Link
                    to="/client/interventions/new"
                    className="bg-teal-700 text-white px-4 py-2 rounded-lg"
                >
                    Signaler une panne
                </Link>
            </div>

            {interventions.length === 0 ? (
                <p className="text-gray-500">
                    Aucune intervention pour le moment.
                </p>
            ) : (
                <>
                    <div>
                        <h2 className="text-lg font-semibold mb-3">
                            Localisation des interventions
                        </h2>

                        <InterventionsMap interventions={interventions} />
                    </div>

                    <div>
                        <h2 className="text-lg font-semibold mb-3">
                            Liste des interventions
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {interventions.map((intervention) => (
                                <InterventionCard
                                    key={intervention._id}
                                    intervention={intervention}
                                />
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default ClientInterventions;
