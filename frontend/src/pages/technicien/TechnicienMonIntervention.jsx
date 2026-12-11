
import useMyIntervention from '../../hooks/useMyIntervention';

const TechnicienMonIntervention = () => {
    const {
        intervention,
        isLoading,
        isUpdating,
        error,
        updateStatut
    } = useMyIntervention();

    if (isLoading) {
        return <p className="p-6">Chargement de votre intervention...</p>;
    }

    return (
        <div className="p-6">
            <h1 className="mb-6 text-2xl font-bold">
                Mon intervention
            </h1>

            {error && (
                <div className="mb-4 rounded-lg bg-red-100 p-4 text-red-700">
                    {error}
                </div>
            )}

            {!intervention ? (
                <p className="rounded-lg bg-gray-100 p-5">
                    Vous n'avez aucune intervention en cours.
                </p>
            ) : (
                <div className="max-w-2xl rounded-xl border bg-white p-6 shadow-sm">
                    <h2 className="mb-4 text-xl font-semibold">
                        {intervention.titre}
                    </h2>

                    <p className="mb-2 text-gray-600">
                        {intervention.description}
                    </p>

                    <div className="my-5 space-y-2">
                        {/* <p>
                            <strong>Site :</strong>{' '}
                            {intervention.site?.nom}
                        </p>

                        <p>
                            <strong>Adresse :</strong>{' '}
                            {intervention.site?.adress}
                        </p> */}

                        <p>
                            <strong>Secteur :</strong>{' '}
                            {intervention.site?.secteur?.libelle || 'Non défini'}
                        </p>

                        <p>
                            <strong>Statut :</strong>{' '}
                            {intervention.status}
                        </p>
                    </div>

                    {intervention.status === 'affectee' && (
                        <button
                            onClick={() => updateStatut('en_cours')}
                            disabled={isUpdating}
                            className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            {isUpdating ? 'Chargement...' : 'Démarrer l’intervention'}
                        </button>
                    )}

                    {intervention.status === 'en_cours' && (
                        <button
                            onClick={() => updateStatut('terminee')}
                            disabled={isUpdating}
                            className="rounded-lg bg-green-600 px-5 py-2 text-white hover:bg-green-700 disabled:opacity-50"
                        >
                            {isUpdating ? 'Chargement...' : 'Terminer l’intervention'}
                        </button>
                    )}

                    {intervention.status === 'terminee' && (
                        <p className="rounded-lg bg-green-100 p-3 text-green-700">
                            Cette intervention est terminée.
                        </p>
                    )}
                </div>
            )}
        </div>
    );
};

export default TechnicienMonIntervention;
