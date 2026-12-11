
import { useState } from 'react';
import { updateSite } from '../../services/siteService';

const SiteEditForm = ({ site, onSuccess, onCancel }) => {
    const [nom, setNom] = useState(site.nom);
    const [adress, setAdress] = useState(site.adress);
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            setIsSubmitting(true);

            const updatedSite = await updateSite(site._id, {
                nom,
                adress
            });

            onSuccess(updatedSite);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Erreur lors de la modification du site'
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white border rounded-xl p-6 space-y-4">

            <h2 className="text-xl font-semibold">
                Modifier le site
            </h2>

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

            {error && (
                <p className="text-red-500">{error}</p>
            )}

            <div className="flex gap-3">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-teal-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
                >
                    {isSubmitting ? 'Modification...' : 'Enregistrer'}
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

export default SiteEditForm;
