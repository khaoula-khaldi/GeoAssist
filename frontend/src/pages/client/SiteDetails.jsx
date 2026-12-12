
import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

import useSiteDetails from '../../hooks/useSiteDetails';
import SitesMap from '../../components/sites/SitesMap';
import SiteEditForm from '../../components/sites/SiteEditForm';

const SiteDetails = () => {
    const { id } = useParams();

    const { site, setSite, isLoading, error } = useSiteDetails(id);

    const [showForm, setShowForm] = useState(false);
    const [success, setSuccess] = useState('');

    const handleSuccess = (updatedSite) => {
        setSite(currentSite => ({
            ...currentSite,
            nom: updatedSite.nom,
            adress: updatedSite.adress,
            updatedAt: updatedSite.updatedAt
        }));

        setShowForm(false);
        setSuccess('Site modifié avec succès');
    };

    if (isLoading) {
        return <p>Chargement des détails...</p>;
    }

    if (error) {
        return <p className="text-red-500">{error}</p>;
    }

    if (!site) {
        return <p>Site introuvable.</p>;
    }

    return (
        <div className="space-y-6">

            <Link
                to="/client/sites"
                className="text-teal-700 hover:underline"
            >
                ← Retour à mes sites
            </Link>

            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">
                    {site.nom}
                </h1>

                <button
                    onClick={() => {
                        setSuccess('');
                        setShowForm(true);
                    }}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                >
                    Modifier
                </button>
            </div>

            {success && (
                <p className="text-green-600">{success}</p>
            )}

            {showForm ? (
                <SiteEditForm
                    site={site}
                    onSuccess={handleSuccess}
                    onCancel={() => setShowForm(false)}
                />
            ) : (
                <>
                    <p className="text-gray-500">{site.adress}</p>

                    <div className="bg-white rounded-xl border p-5 space-y-3">
                        <h2 className="font-semibold text-lg">
                            Informations du site
                        </h2>

                        <p>
                            <strong>Secteur :</strong>{' '}
                            {site.secteur?.libelle}
                        </p>

                        <p>
                            <strong>Code secteur :</strong>{' '}
                            {site.secteur?.code}
                        </p>

                        <p>
                            <strong>Date de création :</strong>{' '}
                            {new Date(site.createdAt).toLocaleDateString('fr-FR')}
                        </p>
                    </div>

                    <div className="bg-white rounded-xl border p-5 space-y-4">
                        <h2 className="font-semibold text-lg">
                            Localisation du site
                        </h2>

                        <SitesMap site={site} />
                    </div>
                </>
            )}
        </div>
    );
};

export default SiteDetails;
