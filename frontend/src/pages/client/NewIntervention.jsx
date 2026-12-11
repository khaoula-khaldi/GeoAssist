
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getMySites } from '../../services/siteService';
import { createIntervention } from '../../services/interventionService';

const NewIntervention = () => {
    const navigate = useNavigate();

    const [sites, setSites] = useState([]);
    const [site, setSite] = useState('');
    const [titre, setTitre] = useState('');
    const [description, setDescription] = useState('');

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const fetchSites = async () => {
            try {
                const data = await getMySites();
                setSites(Array.isArray(data) ? data : []);
            } catch (err) {
                setError(err.message);
            }
        };

        fetchSites();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            setIsLoading(true);

            await createIntervention({
                site,
                titre,
                description
            });

            setSuccess('Votre panne a été signalée avec succès !');

            setTimeout(() => {
                navigate('/client/interventions');
            }, 1500);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Erreur lors du signalement de la panne.'
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">

            <Link
                to="/client/interventions"
                className="text-teal-700 hover:underline"
            >
                ← Retour aux interventions
            </Link>

            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    Signaler une panne
                </h1>
                <p className="text-gray-500 mt-1">
                    Décrivez le problème rencontré sur votre site.
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="bg-white border rounded-xl p-6 space-y-5"
            >
                <div>
                    <label className="block font-medium mb-2">
                        Site concerné
                    </label>

                    <select
                        value={site}
                        onChange={(e) => setSite(e.target.value)}
                        className="w-full border rounded-lg p-3"
                        required
                    >
                        <option value="">Sélectionner un site</option>

                        {sites.map((item) => (
                            <option key={item._id} value={item._id}>
                                {item.nom}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block font-medium mb-2">
                        Titre de la panne
                    </label>

                    <input
                        type="text"
                        value={titre}
                        onChange={(e) => setTitre(e.target.value)}
                        placeholder="Ex : Panne de machine"
                        className="w-full border rounded-lg p-3"
                        required
                    />
                </div>

                <div>
                    <label className="block font-medium mb-2">
                        Description
                    </label>

                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Décrivez le problème..."
                        rows="5"
                        className="w-full border rounded-lg p-3"
                        required
                    />
                </div>

                {error && (
                    <p className="text-red-600">{error}</p>
                )}

                {success && (
                    <p className="text-green-600">{success}</p>
                )}

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-teal-700 text-white py-3 rounded-lg hover:bg-teal-800 disabled:opacity-50"
                >
                    {isLoading ? 'Envoi...' : 'Signaler la panne'}
                </button>
            </form>
        </div>
    );
};

export default NewIntervention;
