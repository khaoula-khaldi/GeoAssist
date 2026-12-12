import { useState } from 'react';
import useActiveSectors from '../../hooks/useActiveSectors';
import { createSite } from '../../services/siteService';
import SiteMapPicker from '../../hooks/SiteMapPicker';

const SiteForm = ({ onSuccess, onCancel }) => {
    const { sectors, isLoading: sectorsLoading, error: sectorsError } =
        useActiveSectors();

    const [nom, setNom] = useState('');
    const [adress, setAdress] = useState('');
    const [secteur, setSecteur] = useState('');
    const [coordinates, setCoordinates] = useState(null);

    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!coordinates) {
            setError('Veuillez sélectionner une localisation sur la carte');
            return;
        }

        try {
            setIsSubmitting(true);

            await createSite({
                nom,
                adress,
                secteur,
                coordinates
            });

            await onSuccess();
        } catch (err) {
            setError(
                err.response?.data?.message || 'Erreur lors de la création du site'
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border space-y-4">

            <h2 className="text-xl font-semibold">Ajouter un site</h2>

            <div>
                <label className="block mb-1">Nom du site</label>
                <input
                    type="text"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    className="w-full border rounded-lg p-2"
                    required
                />
            </div>

            <div>
                <label className="block mb-1">Adresse</label>
                <input
                    type="text"
                    value={adress}
                    onChange={(e) => setAdress(e.target.value)}
                    className="w-full border rounded-lg p-2"
                    required
                />
            </div>

            <div>
                <label className="block mb-1">Secteur</label>

                {sectorsLoading ? (
                    <p>Chargement des secteurs...</p>
                ) : sectorsError ? (
                    <p className="text-red-500">{sectorsError}</p>
                ) : (
                    <select
                        value={secteur}
                        onChange={(e) => setSecteur(e.target.value)}
                        className="w-full border rounded-lg p-2"
                        required
                    >
                        <option value="">Choisir un secteur</option>

                        {sectors.map((sector) => (
                            <option key={sector._id} value={sector._id}>
                                {sector.libelle}
                            </option>
                        ))}
                    </select>
                )}
            </div>

            <div>
                <label className="block mb-2">Localisation du site</label>

                <SiteMapPicker
                    coordinates={coordinates}
                    onChange={setCoordinates}
                />

                {coordinates && (
                    <p className="text-sm text-gray-600 mt-2">
                        Longitude : {coordinates[0]}, Latitude : {coordinates[1]}
                    </p>
                )}
            </div>

            {error && (
                <p className="text-red-500">{error}</p>
            )}

            <div className="flex gap-3">
                <button
                    type="submit"
                    disabled={isSubmitting || sectorsLoading || sectors.length === 0}
                    className="bg-teal-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
                >
                    {isSubmitting ? 'Création...' : 'Créer le site'}
                </button>

                <button
                    type="button"
                    onClick={onCancel}
                    className="border px-4 py-2 rounded-lg"
                >
                    Annuler
                </button>
            </div>
        </form>
    );
};

export default SiteForm;