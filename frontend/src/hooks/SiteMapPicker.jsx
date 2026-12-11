
import {
    MapContainer,
    TileLayer,
    Marker,
    useMapEvents
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const MapClick = ({ onSelect }) => {
    useMapEvents({
        click(e) {
            onSelect([
                e.latlng.lng,
                e.latlng.lat
            ]);
        }
    });

    return null;
};

const SiteMapPicker = ({ coordinates, onChange }) => {
    const defaultPosition = [33.5731, -7.5898];

    const position = coordinates
        ? [coordinates[1], coordinates[0]]
        : defaultPosition;

    return (
        <MapContainer
            center={position}
            zoom={6}
            className="h-[400px] w-full rounded-lg"
        >
            <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <MapClick onSelect={onChange} />

            {coordinates && (
                <Marker position={position} />
            )}
        </MapContainer>
    );
};

export default SiteMapPicker;