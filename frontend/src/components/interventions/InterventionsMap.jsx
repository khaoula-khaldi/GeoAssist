
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const InterventionsMap = ({ interventions }) => {

    const markers = interventions.filter((intervention) => {
        return intervention.site?.localisation?.geometry?.coordinates?.length === 2;
    });

    if (markers.length === 0) {
        return (
            <p className="text-gray-500">
                Aucune localisation disponible.
            </p>
        );
    }

    const coordinates = markers[0].site.localisation.geometry.coordinates;
    const center = [coordinates[1], coordinates[0]];

    return (
        <div className="h-[400px] rounded-xl overflow-hidden">
            <MapContainer
                center={center}
                zoom={7}
                className="h-full w-full"
            >
                <TileLayer
                    attribution='&copy; OpenStreetMap'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {markers.map((intervention) => {
                    const [lng, lat] = intervention.site.localisation.geometry.coordinates;

                    return (
                        <Marker
                            key={intervention._id}
                            position={[lat, lng]}
                        >
                            <Popup>
                                <strong>{intervention.titre}</strong>
                                <br />
                                {intervention.site.nom}
                            </Popup>
                        </Marker>
                    );
                })}
            </MapContainer>
        </div>
    );
};

export default InterventionsMap;
