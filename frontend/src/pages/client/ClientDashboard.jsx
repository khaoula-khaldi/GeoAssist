
import { useEffect, useState } from 'react';
import useInterventionStatistiques from '../../hooks/useInterventionStatistiques';

const getToday = () => {
    const date = new Date();
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

const getFirstDayOfMonth = () => {
    const date = new Date();
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-01`;
};

const ClientDashboard = () => {
    const { statistiques, isLoading, error, fetchStatistiques } =
        useInterventionStatistiques();

    const [dateDebut, setDateDebut] = useState(getFirstDayOfMonth());
    const [dateFin, setDateFin] = useState(getToday());
    const [filterError, setFilterError] = useState('');

    useEffect(() => {
        fetchStatistiques(dateDebut, dateFin);
    }, []);

    const handleFilter = () => {
        setFilterError('');

        if (!dateDebut || !dateFin) {
            setFilterError('Veuillez sélectionner les deux dates');
            return;
        }

        if (dateDebut > dateFin) {
            setFilterError('La date de début doit être antérieure à la date de fin');
            return;
        }

        fetchStatistiques(dateDebut, dateFin);
    };

    const totalInterventions = statistiques.reduce(
        (total, item) => total + item.totalInterventions,
        0
    );

    const totalTerminees = statistiques.reduce(
        (total, item) => total + item.interventionsTerminees,
        0
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    Tableau de bord
                </h1>
                <p className="mt-1 text-gray-500">
                    Consultez les statistiques de vos interventions.
                </p>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
                <h2 className="mb-4 text-lg font-semibold text-gray-800">
                    Filtrer par période
                </h2>

                <div className="flex flex-wrap items-end gap-4">
                    <div>
                        <label className="mb-1 block text-sm text-gray-600">
                            Date de début
                        </label>
                        <input
                            type="date"
                            value={dateDebut}
                            onChange={(e) => setDateDebut(e.target.value)}
                            className="rounded-lg border border-gray-300 px-3 py-2"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm text-gray-600">
                            Date de fin
                        </label>
                        <input
                            type="date"
                            value={dateFin}
                            onChange={(e) => setDateFin(e.target.value)}
                            className="rounded-lg border border-gray-300 px-3 py-2"
                        />
                    </div>

                    <button
                        onClick={handleFilter}
                        disabled={isLoading}
                        className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                        {isLoading ? 'Chargement...' : 'Filtrer'}
                    </button>
                </div>

                {filterError && (
                    <p className="mt-3 text-sm text-red-600">
                        {filterError}
                    </p>
                )}
            </div>

            {error && (
                <div className="rounded-lg bg-red-50 p-4 text-red-700">
                    {error}
                </div>
            )}

            {isLoading ? (
                <p className="text-gray-500">Chargement des statistiques...</p>
            ) : (
                <>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <div className="rounded-xl bg-white p-5 shadow-sm">
                            <p className="text-sm text-gray-500">
                                Total des interventions
                            </p>
                            <p className="mt-2 text-3xl font-bold text-gray-800">
                                {totalInterventions}
                            </p>
                        </div>

                        <div className="rounded-xl bg-white p-5 shadow-sm">
                            <p className="text-sm text-gray-500">
                                Interventions terminées
                            </p>
                            <p className="mt-2 text-3xl font-bold text-green-600">
                                {totalTerminees}
                            </p>
                        </div>

                        <div className="rounded-xl bg-white p-5 shadow-sm">
                            <p className="text-sm text-gray-500">
                                Secteurs concernés
                            </p>
                            <p className="mt-2 text-3xl font-bold text-blue-600">
                                {statistiques.length}
                            </p>
                        </div>
                    </div>

                    <div className="rounded-xl bg-white p-5 shadow-sm">
                        <h2 className="mb-4 text-lg font-semibold text-gray-800">
                            Statistiques par secteur
                        </h2>

                        {statistiques.length === 0 ? (
                            <p className="text-gray-500">
                                Aucune intervention trouvée pour cette période.
                            </p>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="border-b text-sm text-gray-500">
                                            <th className="p-3">Secteur</th>
                                            <th className="p-3">Total</th>
                                            <th className="p-3">Terminées</th>
                                            <th className="p-3">Délai moyen</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {statistiques.map((item) => (
                                            <tr
                                                key={item.secteur}
                                                className="border-b last:border-0"
                                            >
                                                <td className="p-3 font-medium text-gray-800">
                                                    {item.secteur}
                                                </td>
                                                <td className="p-3">
                                                    {item.totalInterventions}
                                                </td>
                                                <td className="p-3 text-green-600">
                                                    {item.interventionsTerminees}
                                                </td>
                                                <td className="p-3">
                                                    {item.delaiMoyenResolutionHeures === null
                                                        ? '—'
                                                        : `${item.delaiMoyenResolutionHeures} h`}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default ClientDashboard;
