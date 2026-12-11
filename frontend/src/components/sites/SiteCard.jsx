import { Link } from 'react-router-dom';

const SiteCard = ({ site }) => {
    return (
        <Link to={`/client/sites/${site._id}`}>
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition cursor-pointer">

                <h2 className="text-lg font-semibold text-gray-800">
                    {site.nom}
                </h2>

                <p className="text-sm text-gray-500 mt-2">
                    {site.adress}
                </p>

                <div className="mt-4">
                    <p className="text-sm text-gray-600">
                        Secteur : {site.secteur?.libelle}
                    </p>

                    <p className="text-sm text-gray-600 mt-1">
                        Code : {site.secteur?.code}
                    </p>
                </div>

                <div className="mt-4 text-teal-700 font-medium text-sm">
                    Voir les détails →
                </div>

            </div>
        </Link>
    );
};

export default SiteCard;