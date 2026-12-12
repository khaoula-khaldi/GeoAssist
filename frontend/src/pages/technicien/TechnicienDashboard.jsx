
import { useEffect, useState } from 'react';
import useMesInterventions from '../../hooks/useMesInterventions';

const TechnicienDashboard = () => {
    const {
        interventions,
        isLoading,
        error,
        fetchMesInterventions
    } = useMesInterventions();

    const [statusFilter, setStatusFilter] = useState('');

    useEffect(() => {
        fetchMesInterventions();
    }, []);

    const filteredInterventions = statusFilter
        ? interventions.filter((intervention) => intervention.status === statusFilter)
        : interventions;

    const total = interventions.length;

    const affectees = interventions.filter(
        (intervention) => intervention.status === 'affectee'
    ).length;

    const enCours = interventions.filter(
        (intervention) => intervention.status === 'en_cours'
    ).length;

    const terminees = interventions.filter(
        (intervention) => intervention.status === 'terminee'
    ).length;

    const statistiques = [
        {
            label: 'Total interventions',
            value: total,
            color: 'bg-blue-50 text-blue-700'
        },
        {
            label: 'Affectées',
            value: affectees,
            color: 'bg-orange-50 text-orange-700'
        },
        {
            label: 'En cours',
            value: enCours,
            color: 'bg-yellow-50 text-yellow-700'
        },
        {
            label: 'Terminées',
            value: terminees,
            color: 'bg-green-50 text-green-700'
        }
    ];

    const getStatusLabel = (status) => {
        const labels = {
            affectee: 'Affectée',
            en_cours: 'En cours',
            terminee: 'Terminée'
        };

        return labels[status] || status;
    };

    const getStatusColor = (status) => {
        const colors = {
            affectee: 'bg-orange-100 text-orange-700',
            en_cours: 'bg-yellow-100 text-yellow-700',
            terminee: 'bg-green-100 text-green-700'
        };

        return colors[status] || 'bg-gray-100 text-gray-700';
    };

    const formatDate = (date) => {
        if (!date) return 'Non disponible';

        return new Date(date).toLocaleDateString('fr-FR');
    };

    return (
        <div className="space-y-8">

            <div>
                <h1 className="text-2xl font-bold text-[#173b46]">
                    Dashboard Technicien
                </h1>

                <p className="text-sm text-gray-500 mt-2">
                    Consultez et suivez toutes vos interventions.
                </p>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {statistiques.map((stat) => (
                    <div
                        key={stat.label}
                        className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm"
                    >
                        <p className="text-sm text-gray-500">
                            {stat.label}
                        </p>

                        <p className={`text-3xl font-bold mt-3 ${stat.color.split(' ')[1]}`}>
                            {isLoading ? '...' : stat.value}
                        </p>
                    </div>
                ))}
            </div>

            <section className="bg-white rounded-xl border border-gray-200 shadow-sm">

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border-b border-gray-200">

                    <div>
                        <h2 className="text-lg font-bold text-[#173b46]">
                            Mes interventions
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            {filteredInterventions.length} intervention(s)
                        </p>
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#38b6a3]"
                    >
                        <option value="">Tous les statuts</option>
                        <option value="affectee">Affectées</option>
                        <option value="en_cours">En cours</option>
                        <option value="terminee">Terminées</option>
                    </select>

                </div>

                {isLoading ? (
                    <div className="p-10 text-center text-gray-500">
                        Chargement des interventions...
                    </div>
                ) : filteredInterventions.length === 0 ? (
                    <div className="p-10 text-center">
                        <p className="text-gray-500">
                            {statusFilter
                                ? 'Aucune intervention avec ce statut.'
                                : 'Vous n’avez aucune intervention pour le moment.'}
                        </p>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100">

                        {filteredInterventions.map((intervention) => (
                            <div
                                key={intervention._id}
                                className="p-5 hover:bg-gray-50 transition"
                            >

                                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">

                                    <div className="space-y-3 flex-1">

                                        <h3 className="font-semibold text-[#173b46] text-lg">
                                            {intervention.titre}
                                        </h3>

                                        <p className="text-sm text-gray-600">
                                            {intervention.description || 'Aucune description'}
                                        </p>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">

                                            <div>
                                                <span className="text-gray-400">Site : </span>
                                                <span className="text-gray-700 font-medium">
                                                    {intervention.site?.nom || 'Non disponible'}
                                                </span>
                                            </div>

                                            <div>
                                                <span className="text-gray-400">Secteur : </span>
                                                <span className="text-gray-700 font-medium">
                                                    {intervention.site?.secteur?.libelle || 'Non disponible'}
                                                </span>
                                            </div>

                                            <div>
                                                <span className="text-gray-400">Adresse : </span>
                                                <span className="text-gray-700">
                                                    {intervention.site?.adress || 'Non disponible'}
                                                </span>
                                            </div>

                                            <div>
                                                <span className="text-gray-400">Créée le : </span>
                                                <span className="text-gray-700">
                                                    {formatDate(intervention.createdAt)}
                                                </span>
                                            </div>

                                            {intervention.dateAffectation && (
                                                <div>
                                                    <span className="text-gray-400">Affectée le : </span>
                                                    <span className="text-gray-700">
                                                        {formatDate(intervention.dateAffectation)}
                                                    </span>
                                                </div>
                                            )}

                                            {intervention.dateCloture && (
                                                <div>
                                                    <span className="text-gray-400">Clôturée le : </span>
                                                    <span className="text-gray-700">
                                                        {formatDate(intervention.dateCloture)}
                                                    </span>
                                                </div>
                                            )}

                                        </div>

                                    </div>

                                    <div>
                                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(intervention.status)}`}>
                                            {getStatusLabel(intervention.status)}
                                        </span>
                                    </div>

                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </section>

        </div>
    );
};

export default TechnicienDashboard;
