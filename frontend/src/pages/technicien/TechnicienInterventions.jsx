
import { useEffect, useState } from 'react';

import { priseEnCharge } from '../../services/interventionService';
import { getMyPosition } from '../../services/technicienService';

import useNearbyInterventions from '../../hooks/useNearbyInterventions';

import NearbySearch from '../../components/technicien/NearbySearch';
import NearbyInterventionCard from '../../components/technicien/NearbyInterventionCard';
import NearbyInterventionsMap from '../../components/technicien/NearbyInterventionsMap';

// Messages d'erreurs selon le statut HTTP
const getErrorMessage = (err, fallback) => {
    const status = err.response?.status;
    const serverMessage = err.response?.data?.message;

    if (!err.response) {
        return 'Impossible de contacter le serveur. Vérifiez votre connexion.';
    }

    switch (status) {
        case 400:
            return serverMessage || 'Les données envoyées sont invalides.';

        case 401:
            return 'Votre session a expiré. Veuillez vous reconnecter.';

        case 403:
            return serverMessage || 'Vous n’avez pas l’autorisation d’effectuer cette action.';

        case 404:
            return serverMessage || 'La ressource demandée est introuvable.';

        case 409:
            return serverMessage || 'Cette intervention n’est plus disponible ou vous avez déjà une intervention en cours.';

        case 500:
            return 'Une erreur interne est survenue. Veuillez réessayer plus tard.';

        default:
            return serverMessage || fallback;
    }
};

const TechnicienInterventions = () => {
    const {
        interventions,
        isLoading,
        error,
        searchNearby,
        removeIntervention
    } = useNearbyInterventions();

    const [rayon, setRayon] = useState(5);

    const [position, setPosition] = useState(null);
    const [positionLoading, setPositionLoading] = useState(true);
    const [positionError, setPositionError] = useState('');

    const [selectedIntervention, setSelectedIntervention] = useState(null);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [actionError, setActionError] = useState('');
    const [actionSuccess, setActionSuccess] = useState('');

    // Scroll automatique vers le haut en cas d'erreur
    useEffect(() => {
        if (actionError) {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    }, [actionError]);

    // Récupérer la position du technicien
    useEffect(() => {
        const fetchPosition = async () => {
            try {
                setPositionLoading(true);
                setPositionError('');

                const data = await getMyPosition();

                const coordinates = data?.geometry?.coordinates;

                if (
                    !Array.isArray(coordinates) ||
                    coordinates.length !== 2 ||
                    !coordinates.every(Number.isFinite)
                ) {
                    throw new Error('Position invalide.');
                }

                const [longitude, latitude] = coordinates;

                if (
                    longitude < -180 || longitude > 180 ||
                    latitude < -90 || latitude > 90
                ) {
                    throw new Error('Coordonnées géographiques invalides.');
                }

                setPosition([latitude, longitude]);

            } catch (err) {
                setPositionError(
                    err.response
                        ? getErrorMessage(
                            err,
                            'Impossible de récupérer votre position.'
                        )
                        : err.message === 'Position invalide.' ||
                          err.message === 'Coordonnées géographiques invalides.'
                            ? err.message
                            : 'Impossible de contacter le serveur.'
                );
            } finally {
                setPositionLoading(false);
            }
        };

        fetchPosition();
    }, []);

    // Sélectionner une intervention
    const handleSelectIntervention = (intervention) => {
        setSelectedIntervention(intervention);
        setActionError('');
        setActionSuccess('');
    };

    // Rechercher les interventions proches
    const handleSearch = (value) => {
        setRayon(value);
        setSelectedIntervention(null);
        setActionError('');
        setActionSuccess('');

        searchNearby(value);
    };

    // Prendre en charge une intervention
    const handlePriseEnCharge = async () => {
        if (!selectedIntervention || isSubmitting) return;

        try {
            setIsSubmitting(true);
            setActionError('');
            setActionSuccess('');

            await priseEnCharge(selectedIntervention.id, rayon);

            removeIntervention(selectedIntervention.id);
            setSelectedIntervention(null);

            setActionSuccess(
                'L’intervention a été prise en charge avec succès. Votre disponibilité a été mise à jour.'
            );

        } catch (err) {
            setActionError(
                getErrorMessage(
                    err,
                    'Une erreur est survenue lors de la prise en charge.'
                )
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="p-6 space-y-6">

            {/* En-tête */}
            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    Interventions proches
                </h1>

                <p className="text-gray-500 mt-1">
                    Consultez et prenez en charge les interventions autour de votre position.
                </p>
            </div>

            {/* Message d'erreur de prise en charge */}
            {actionError && (
                <div
                    role="alert"
                    className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl"
                >
                    <span className="text-red-700 text-xl">!</span>

                    <div>
                        <h3 className="font-semibold text-red-800">
                            Prise en charge impossible
                        </h3>

                        <p className="text-sm text-red-700 mt-1">
                            {actionError}
                        </p>
                    </div>
                </div>
            )}

            {/* Message de succès */}
            {actionSuccess && (
                <div
                    role="status"
                    className="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-xl"
                >
                    <span className="text-green-700 text-xl">✓</span>

                    <div>
                        <h3 className="font-semibold text-green-800">
                            Prise en charge réussie
                        </h3>

                        <p className="text-sm text-green-700 mt-1">
                            {actionSuccess}
                        </p>
                    </div>
                </div>
            )}

            {/* Recherche */}
            <div className="bg-white border border-gray-200 rounded-xl p-4">
                <NearbySearch
                    rayon={rayon}
                    setRayon={setRayon}
                    onSearch={handleSearch}
                    isLoading={isLoading}
                />
            </div>

            {/* Message de recherche */}
            {error && (
                <div
                    role="alert"
                    className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl"
                >
                    <span className="text-red-600 text-xl">!</span>

                    <div>
                        <h3 className="font-semibold text-red-800">
                            Erreur de recherche
                        </h3>

                        <p className="text-sm text-red-700 mt-1">
                            {error}
                        </p>
                    </div>
                </div>
            )}

            {/* Carte */}
            <div className="bg-white border border-gray-200 rounded-xl p-4">
                <h2 className="font-semibold text-lg text-gray-800 mb-4">
                    Carte des interventions
                </h2>

                {positionLoading ? (
                    <p className="text-gray-500">
                        Chargement de votre position...
                    </p>
                ) : positionError ? (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-red-700 text-sm">
                            {positionError}
                        </p>
                    </div>
                ) : position ? (
                    <NearbyInterventionsMap
                        position={position}
                        interventions={interventions}
                        onSelect={handleSelectIntervention}
                        rayon={rayon}
                    />
                ) : null}
            </div>

            {/* Liste des interventions */}
            <section>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Interventions trouvées
                    </h2>

                    <span className="bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-sm font-semibold">
                        {interventions.length}
                    </span>
                </div>

                {isLoading ? (
                    <div className="bg-white border rounded-xl p-8 text-center">
                        <p className="text-gray-500">
                            Recherche des interventions en cours...
                        </p>
                    </div>
                ) : interventions.length === 0 ? (
                    <div className="bg-white border border-gray-200 rounded-xl p-8 text-center">
                        <h3 className="font-semibold text-gray-700">
                            Aucune intervention trouvée
                        </h3>

                        <p className="text-gray-500 text-sm mt-2">
                            Aucune intervention disponible dans un rayon de {rayon} km.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                        {interventions.map((intervention) => (
                            <NearbyInterventionCard
                                key={intervention.id}
                                intervention={intervention}
                                isSelected={
                                    selectedIntervention?.id === intervention.id
                                }
                                onSelect={handleSelectIntervention}
                            />
                        ))}
                    </div>
                )}
            </section>

            {/* Détails de l'intervention */}
            {selectedIntervention && (
                <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">

                    {/* Header */}
                    <div className="bg-teal-50 border-b border-teal-100 px-5 py-4">
                        <h2 className="text-lg font-bold text-gray-800">
                            Détails de l'intervention
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            Informations sur cette intervention
                        </p>
                    </div>

                    <div className="p-5 space-y-4">

                        <div>
                            <p className="text-sm text-gray-500">
                                Titre
                            </p>

                            <p className="font-semibold text-gray-800">
                                {selectedIntervention.titre}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            <div className="bg-gray-50 p-3 rounded-lg">
                                <p className="text-sm text-gray-500">
                                    Site
                                </p>

                                <p className="font-medium text-gray-800">
                                    {selectedIntervention.site}
                                </p>
                            </div>

                            <div className="bg-gray-50 p-3 rounded-lg">
                                <p className="text-sm text-gray-500">
                                    Secteur
                                </p>

                                <p className="font-medium text-gray-800">
                                    {selectedIntervention.secteur}
                                </p>
                            </div>

                            <div className="bg-gray-50 p-3 rounded-lg">
                                <p className="text-sm text-gray-500">
                                    Distance
                                </p>

                                <p className="font-semibold text-teal-700">
                                    {Number(selectedIntervention.distance).toFixed(2)} km
                                </p>
                            </div>

                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-100">

                            <button
                                onClick={handlePriseEnCharge}
                                disabled={isSubmitting}
                                className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-lg font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting
                                    ? 'Traitement en cours...'
                                    : 'Prendre en charge'}
                            </button>

                            <button
                                onClick={() => {
                                    setSelectedIntervention(null);
                                    setActionError('');
                                }}
                                disabled={isSubmitting}
                                className="border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg hover:bg-gray-50 transition disabled:opacity-50"
                            >
                                Fermer
                            </button>

                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default TechnicienInterventions;
