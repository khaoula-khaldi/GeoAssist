
import { useEffect, useState } from 'react';

import useNearbyInterventions from '../../hooks/useNearbyInterventions';

import { getMyPosition } from '../../services/technicienService';

import NearbySearch from '../../components/technicien/NearbySearch';
import NearbyInterventionCard from '../../components/technicien/NearbyInterventionCard';
import NearbyInterventionsMap from '../../components/technicien/NearbyInterventionsMap';

const TechnicienInterventions = () => {
    const {
        interventions,
        isLoading,
        error,
        searchNearby
    } = useNearbyInterventions();

    const [rayon, setRayon] = useState(5);

    const [position, setPosition] = useState(null);
    const [positionLoading, setPositionLoading] = useState(true);
    const [positionError, setPositionError] = useState('');

    const [selectedIntervention, setSelectedIntervention] = useState(null);

    useEffect(() => {
        const fetchPosition = async () => {
            try {
                const data = await getMyPosition();

                const [longitude, latitude] = data.geometry.coordinates;

                setPosition([latitude, longitude]);
            } catch (err) {
                setPositionError(
                    err.response?.data?.message ||
                    'Impossible de récupérer votre position.'
                );
            } finally {
                setPositionLoading(false);
            }
        };

        fetchPosition();
    }, []);

    const handleSearch = (value) => {
        setRayon(value);
        setSelectedIntervention(null);
        searchNearby(value);
    };

    return (
        <div className="p-6 space-y-6">

            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    Interventions proches
                </h1>

                <p className="text-gray-500 mt-1">
                    Consultez les interventions autour de votre position.
                </p>
            </div>

            <NearbySearch
                rayon={rayon}
                setRayon={setRayon}
                onSearch={handleSearch}
                isLoading={isLoading}
            />

            {error && (
                <p className="text-red-600">
                    {error}
                </p>
            )}

            {/* Carte */}
            <div className="bg-white border rounded-xl p-4">
                <h2 className="font-semibold text-lg mb-4">
                    Carte des interventions
                </h2>

                {positionLoading ? (
                    <p>Chargement de votre position...</p>
                ) : positionError ? (
                    <p className="text-red-600">{positionError}</p>
                ) : (
                    <NearbyInterventionsMap
                        position={position}
                        interventions={interventions}
                        onSelect={setSelectedIntervention}
                        rayon={rayon}
                    />
                )}
            </div>

            {/* Résultats */}
            <section>
                <h2 className="text-xl font-semibold mb-4">
                    Interventions trouvées ({interventions.length})
                </h2>

                {isLoading ? (
                    <p>Recherche en cours...</p>
                ) : interventions.length === 0 ? (
                    <p className="text-gray-500">
                        Aucune intervention trouvée dans ce rayon.
                    </p>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                        {interventions.map((intervention) => (
                            <NearbyInterventionCard
                                key={intervention.id}
                                intervention={intervention}
                                isSelected={
                                    selectedIntervention?.id === intervention.id
                                }
                                onSelect={setSelectedIntervention}
                            />
                        ))}
                    </div>
                )}
            </section>

            {/* Détails de l'intervention sélectionnée */}
            {selectedIntervention && (
                <div className="bg-white border border-teal-200 rounded-xl p-5">
                    <h2 className="text-lg font-bold mb-3">
                        Détails de l'intervention
                    </h2>

                    <p>
                        <strong>Titre :</strong> {selectedIntervention.titre}
                    </p>

                    <p>
                        <strong>Site :</strong> {selectedIntervention.site}
                    </p>

                    <p>
                        <strong>Secteur :</strong> {selectedIntervention.secteur}
                    </p>

                    <p>
                        <strong>Distance :</strong>{' '}
                        {Number(selectedIntervention.distance).toFixed(2)} km
                    </p>

                    <button
                        onClick={() => setSelectedIntervention(null)}
                        className="text-teal-700 underline mt-3"
                    >
                        Fermer
                    </button>
                </div>
            )}

        </div>
    );
};

export default TechnicienInterventions;
