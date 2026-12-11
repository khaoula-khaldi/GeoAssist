import { useParams, Link } from 'react-router-dom';
import useSiteDetails from '../../hooks/useSiteDetails';
import SitesMap from '../../components/sites/SitesMap';

const SiteDetails = () => {
    const { id } = useParams();

    const { site, isLoading, error } = useSiteDetails(id);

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

            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    {site.nom}
                </h1>

                <p className="text-gray-500 mt-2">
                    {site.adress}
                </p>
            </div>

            <div className="bg-white rounded-xl border p-5 space-y-3">
                <h2 className="font-semibold text-lg">
                    Informations du site
                </h2>

                <p>
                    <strong>Secteur :</strong> {site.secteur?.libelle}
                </p>

                <p>
                    <strong>Code secteur :</strong> {site.secteur?.code}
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

        </div>
    );
};

export default SiteDetails;