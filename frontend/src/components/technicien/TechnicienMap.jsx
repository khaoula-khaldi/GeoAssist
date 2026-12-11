
import { useState } from 'react';
import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    useMapEvents
} from 'react-leaflet';

import { updatePosition } from '../../services/technicienService';
import 'leaflet/dist/leaflet.css';

// Sélectionner une position sur la carte
const MapClick = ({ onSelect }) => {
    useMapEvents({
        click(e) {
            onSelect(e.latlng);
        }
    });

    return null;
};

const TechnicienMap = () => {
    const [position, setPosition] = useState(null);
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Enregistrer la position
    const savePosition = async (lat, lng) => {
        try {
            setIsLoading(true);
            setMessage('');

            await updatePosition({
                type: 'Point',
                coordinates: [lng, lat]
            });

            setPosition([lat, lng]);
            setMessage('Votre position a été enregistrée avec succès.');

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Erreur lors de l’enregistrement de la position.'
            );
        } finally {
            setIsLoading(false);
        }
    };

    // Récupérer la position GPS
    const handleGetLocation = () => {
        setMessage('');

        if (!navigator.geolocation) {
            setMessage(
                'La géolocalisation n’est pas supportée par votre navigateur.'
            );
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (result) => {
                const lat = result.coords.latitude;
                const lng = result.coords.longitude;

                savePosition(lat, lng);
            },
            (error) => {
                if (error.code === 1) {
                    setMessage(
                        'Accès à la position refusé. Cliquez sur la carte pour choisir votre position.'
                    );
                } else {
                    setMessage(
                        'Impossible de récupérer votre position GPS. Vous pouvez choisir une position sur la carte.'
                    );
                }
            }
        );
    };

    // Sélection manuelle
    const handleMapClick = (latlng) => {
        savePosition(latlng.lat, latlng.lng);
    };

    return (
        <div className="space-y-4">

            <button
                onClick={handleGetLocation}
                disabled={isLoading}
                className="bg-teal-700 text-white px-4 py-2 rounded-lg disabled:opacity-50"
            >
                {isLoading
                    ? 'Enregistrement...'
                    : 'Utiliser ma position GPS'}
            </button>

            {message && (
                <p className="text-sm text-gray-700">
                    {message}
                </p>
            )}

            <p className="text-sm text-gray-500">
                Vous pouvez également cliquer sur la carte pour choisir votre position manuellement.
            </p>

            <div className="h-[400px] rounded-xl overflow-hidden">
                <MapContainer
                    center={[32.2994, -9.2372]}
                    zoom={7}
                    className="h-full w-full"
                >
                    <TileLayer
                        attribution="&copy; OpenStreetMap"
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    <MapClick onSelect={handleMapClick} />

                    {position && (
                        <Marker position={position}>
                            <Popup>
                                Ma position
                            </Popup>
                        </Marker>
                    )}
                </MapContainer>
            </div>

        </div>
    );
};

export default TechnicienMap;
