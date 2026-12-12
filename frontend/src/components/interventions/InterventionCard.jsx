
const InterventionCard = ({ intervention }) => {
    const statusLabels = {
        a_prendre_en_charge: 'À prendre en charge',
        affectee: 'Affectée',
        en_cours: 'En cours',
        terminee: 'Terminée'
    };

    return (
        <div className="bg-white border rounded-xl p-4 shadow-sm">
            <h3 className="font-bold text-lg">
                {intervention.titre}
            </h3>

            <p className="text-gray-600 mt-2">
                {intervention.description}
            </p>

            <p className="mt-3">
                <strong>Site :</strong> {intervention.site?.nom}
            </p>

            <p>
                <strong>Adresse :</strong> {intervention.site?.adress}
            </p>

            <p className="mt-3 text-teal-700 font-medium">
                {statusLabels[intervention.status] || intervention.status}
            </p>
        </div>
    );
};

export default InterventionCard;
