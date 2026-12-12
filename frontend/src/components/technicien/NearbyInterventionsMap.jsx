
import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    Circle
} from 'react-leaflet';

import 'leaflet/dist/leaflet.css';

const NearbyInterventionsMap = ({
    position,
    interventions,
    onSelect,
    rayon
}) => {
    if (!position) {
        return (
            <p className="text-gray-500">
                Position du technicien introuvable.
            </p>
        );
    }

    const rayonNumber = Number(rayon);

    const radius = Number.isFinite(rayonNumber)
        ? rayonNumber * 1000
        : 5000;

    return (
        <MapContainer
            center={position}
            zoom={12}
            scrollWheelZoom={true}
            className="w-full h-[450px] rounded-lg"
        >
            <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* Position du technicien */}
            <Marker position={position}>
                <Popup>
                    Votre position
                </Popup>
            </Marker>

            {/* Rayon de recherche */}
            <Circle
                center={position}
                radius={radius}
                pathOptions={{
                    color: '#0f766e',
                    fillColor: '#14b8a6',
                    fillOpacity: 0.15,
                    weight: 2
                }}
            />

            {/* Interventions proches */}
            {interventions.map((intervention) => {
                if (
                    !Array.isArray(intervention.coordonnees) ||
                    intervention.coordonnees.length !== 2
                ) {
                    return null;
                }

                const [longitude, latitude] = intervention.coordonnees;

                return (
                    <Marker
                        key={intervention.id}
                        position={[latitude, longitude]}
                    >
                        <Popup>
                            <div>
                                <h3 className="font-semibold">
                                    {intervention.titre}
                                </h3>

                                <p>Site : {intervention.site}</p>
                                <p>Secteur : {intervention.secteur}</p>

                                <p>
                                    Distance : {Number(intervention.distance).toFixed(2)} km
                                </p>

                                <button
                                    onClick={() => onSelect(intervention)}
                                    className="text-blue-600 underline mt-2"
                                >
                                    Voir détails
                                </button>
                            </div>
                        </Popup>
                    </Marker>
                );
            })}
        </MapContainer>
    );
};

export default NearbyInterventionsMap;
