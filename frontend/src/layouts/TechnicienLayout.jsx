
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const TechnicienLayout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const links = [
        {
            name: 'Dashboard',
            path: '/technicien/dashboard',
        },
        {
            name: 'Mes interventions',
            path: '/technicien/interventions',
        },
        {
            name: 'Mon intervention',
            path: '/technicien/mon-intervention',
        },
        {
            name: 'Ma localisation',
            path: '/technicien/localisation',
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex">

            {/* Sidebar */}
            <aside className="w-64 bg-[#102f3c] text-white flex flex-col fixed inset-y-0 left-0">

                <div className="h-20 flex items-center gap-3 px-6 border-b border-white/10">
                    <div className="w-10 h-10 rounded-xl bg-[#38b6a3] flex items-center justify-center font-bold text-xl">
                        G
                    </div>

                    <span className="text-xl font-bold">
                        GeoAssist
                    </span>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-4 py-8 space-y-2">

                    <p className="text-xs text-gray-400 uppercase tracking-wider px-3 mb-4">
                        Espace technicien
                    </p>

                    {links.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            end
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${
                                    isActive
                                        ? 'bg-[#176b68] text-white font-semibold'
                                        : 'text-gray-300 hover:bg-white/10 hover:text-white'
                                }`
                            }
                        >
                            <span>{link.name}</span>
                        </NavLink>
                    ))}

                </nav>

                {/* Logout */}
                <div className="p-4 border-t border-white/10">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-gray-300 hover:bg-red-500/10 hover:text-red-400 transition"
                    >
                        <span>↪</span>
                        Déconnexion
                    </button>
                </div>

            </aside>

            {/* Main content */}
            <div className="flex-1 ml-64 flex flex-col min-h-screen">

                {/* Header */}
                <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8">

                    <div>
                        <h1 className="text-lg font-semibold text-[#173b46]">
                            Espace Technicien
                        </h1>

                        <p className="text-xs text-gray-500 mt-1">
                            Gestion et suivi de vos interventions
                        </p>
                    </div>

                    <div className="flex items-center gap-3">

                        <div className="w-10 h-10 rounded-full bg-[#e0f2ef] text-[#176b68] flex items-center justify-center font-bold">
                            {user?.name?.charAt(0).toUpperCase() || 'T'}
                        </div>

                        <div>
                            <p className="text-sm font-semibold text-gray-800">
                                {user?.name || 'Technicien'}
                            </p>

                            <p className="text-xs text-gray-500">
                                Technicien
                            </p>
                        </div>

                    </div>

                </header>

                {/* Page content */}
                <main className="flex-1 p-8">
                    <Outlet />
                </main>

            </div>

        </div>
    );
};

export default TechnicienLayout;
