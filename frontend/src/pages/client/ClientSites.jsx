import useSites from '../../hooks/useSites';
import SiteCard from '../../components/sites/SiteCard';

const ClientSites = () => {
    const { sites, isLoading, error } = useSites();

    if (isLoading) {
        return <p className="p-6">Chargement des sites...</p>;
    }

    if (error) {
        return <p className="p-6 text-red-500">{error}</p>;
    }

    if (sites.length === 0) {
        return <p className="p-6">Vous n'avez aucun site pour le moment.</p>;
    }

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6">Mes sites</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {sites.map((site) => (
                    <SiteCard key={site._id} site={site} />
                ))}
            </div>
        </div>
    );
};

export default ClientSites;