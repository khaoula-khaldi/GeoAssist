import {
    MapContainer,
    TileLayer,
    Marker,
    Popup
} from 'react-leaflet';

import 'leaflet/dist/leaflet.css';

const SitesMap = ({ site }) => {
    const [longitude, latitude] =
        site.localisation.geometry.coordinates;

    const position = [latitude, longitude];

    return (
        <MapContainer
            center={position}
            zoom={14}
            className="h-[400px] w-full rounded-xl"
        >
            <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker position={position}>
                <Popup>{site.nom}</Popup>
            </Marker>
        </MapContainer>
    );
};

export default SitesMap;