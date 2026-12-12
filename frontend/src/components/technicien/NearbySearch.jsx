
const NearbySearch = ({
    rayon,
    setRayon,
    onSearch,
    isLoading
}) => {
    const handleSubmit = (e) => {
        e.preventDefault();

        const value = Number(rayon);

        if (!Number.isFinite(value) || value < 0.1 || value > 50) {
            return;
        }

        onSearch(value);
    };

    return (
        <div className="bg-teal-50 border border-teal-200 rounded-xl p-5 shadow-sm">
            <div className="mb-4">
                <h2 className="text-lg font-bold text-teal-900">
                    Recherche par proximité
                </h2>

                <p className="text-sm text-gray-600 mt-1">
                    Recherchez les interventions autour de votre position.
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row sm:items-end gap-4"
            >
                <div className="flex flex-col gap-2">
                    <label
                        htmlFor="rayon"
                        className="text-sm font-semibold text-gray-700"
                    >
                        Rayon de recherche (km)
                    </label>

                    <input
                        id="rayon"
                        type="number"
                        min="0.1"
                        max="50"
                        step="0.1"
                        value={rayon}
                        onChange={(e) => setRayon(e.target.value)}
                        className="w-full sm:w-48 border border-gray-300 rounded-lg px-4 py-2.5 bg-white outline-none focus:ring-2 focus:ring-teal-600"
                        required
                    />

                    <span className="text-xs text-gray-500">
                        Minimum : 0.1 km — Maximum : 50 km
                    </span>
                </div>

                <button
                    type="submit"
                    disabled={
                        isLoading ||
                        rayon === '' ||
                        !Number.isFinite(Number(rayon)) ||
                        Number(rayon) < 0.1 ||
                        Number(rayon) > 50
                    }
                    className="bg-teal-700 hover:bg-teal-800 text-white font-medium px-6 py-2.5 rounded-lg transition disabled:opacity-50"
                >
                    {isLoading ? 'Recherche...' : 'Rechercher'}
                </button>
            </form>
        </div>
    );
};

export default NearbySearch;
