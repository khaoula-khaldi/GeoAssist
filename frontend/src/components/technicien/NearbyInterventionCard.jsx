
const NearbyInterventionCard = ({
    intervention,
    onSelect,
    isSelected
}) => {
    return (
        <div
            onClick={() => onSelect(intervention)}
            className={`border rounded-lg p-4 cursor-pointer transition
                ${
                    isSelected
                        ? 'border-teal-600 bg-teal-50'
                        : 'border-gray-200 bg-white hover:bg-gray-50'
                }
            `}
        >
            <h3 className="font-semibold text-lg">
                {intervention.titre}
            </h3>

            <p className="text-gray-600 mt-2">
                Site : {intervention.site}
            </p>

            <p className="text-gray-600">
                Secteur : {intervention.secteur}
            </p>

            <p className="text-teal-700 font-medium mt-2">
                Distance : {Number(intervention.distance).toFixed(2)} km
            </p>
        </div>
    );
};

export default NearbyInterventionCard;
