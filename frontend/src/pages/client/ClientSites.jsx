
import { useState } from 'react';
import useSites from '../../hooks/useSites';
import SiteCard from '../../components/sites/SiteCard';
import SiteForm from '../../components/sites/SiteForm';

const ClientSites = () => {
    const { sites, isLoading, error, refetch } = useSites();
    const [showForm, setShowForm] = useState(false);

    const handleSuccess = async () => {
        await refetch();
        setShowForm(false);
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Mes sites</h1>

                <button
                    onClick={() => setShowForm(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                >
                    Ajouter un site
                </button>
            </div>

            {showForm && (
                <SiteForm
                    onSuccess={handleSuccess}
                    onCancel={() => setShowForm(false)}
                />
            )}

            {isLoading && <p>Chargement des sites...</p>}

            {error && <p className="text-red-500">{error}</p>}

            {!isLoading && !error && sites.length === 0 && (
                <p>Vous n'avez aucun site pour le moment.</p>
            )}

            {!isLoading && sites.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {sites.map(site => (
                        <SiteCard key={site._id} site={site} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ClientSites;
