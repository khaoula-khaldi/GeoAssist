
import { useState } from 'react';
import TechnicienMap from '../../components/technicien/TechnicienMap';
import { updateDisponibilite } from '../../services/technicienService';

const TechnicienLocalisation = () => {

    const [available, setAvailable] = useState(() => {
        const user = JSON.parse(sessionStorage.getItem('user') || '{}');
        return user.available ?? false;
    });

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleDisponibilite = async () => {
        try {
            setIsLoading(true);
            setError('');
            setSuccess('');

            const data = await updateDisponibilite(!available);

            console.log('Disponibilité retournée:', data);

            // Mettre à jour le state
            setAvailable(data.available);

            // Sauvegarder la nouvelle disponibilité
            const user = JSON.parse(
                sessionStorage.getItem('user') || '{}'
            );

            sessionStorage.setItem(
                'user',
                JSON.stringify({
                    ...user,
                    available: data.available
                })
            );

            setSuccess('Disponibilité mise à jour avec succès.');

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Erreur lors de la mise à jour.'
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6">

            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    Ma position et disponibilité
                </h1>

                <p className="text-gray-500 mt-1">
                    Gérez votre disponibilité et votre localisation.
                </p>
            </div>

            <div className="bg-white border rounded-xl p-5 space-y-4">

                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="font-semibold">
                            Ma disponibilité
                        </h2>

                        <p className={
                            available
                                ? 'text-green-600'
                                : 'text-gray-500'
                        }>
                            {available ? 'Disponible' : 'Indisponible'}
                        </p>
                    </div>

                    <button
                        onClick={handleDisponibilite}
                        disabled={isLoading}
                        className="bg-teal-700 text-white px-4 py-2 rounded-lg disabled:opacity-50"
                    >
                        {isLoading
                            ? 'Modification...'
                            : available
                                ? 'Devenir indisponible'
                                : 'Devenir disponible'
                        }
                    </button>
                </div>

                {error && (
                    <p className="text-red-600 text-sm">
                        {error}
                    </p>
                )}

                {success && (
                    <p className="text-green-600 text-sm">
                        {success}
                    </p>
                )}
            </div>

            <div className="bg-white border rounded-xl p-5 space-y-4">
                <h2 className="font-semibold text-lg">
                    Ma localisation
                </h2>

                <TechnicienMap />
            </div>

        </div>
    );
};

export default TechnicienLocalisation;
