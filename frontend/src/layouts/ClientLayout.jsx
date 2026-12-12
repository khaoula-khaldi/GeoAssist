
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ClientLayout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">

            {/* Sidebar */}
            <aside className="w-64 bg-[#102f3c] text-white fixed inset-y-0 left-0 p-6">

                <h1 className="text-2xl font-bold mb-10">
                    GeoAssist
                </h1>

                <nav className="flex flex-col gap-3">

                    <NavLink to="/client/dashboard" className="p-3 rounded hover:bg-[#176b68]">
                        Dashboard
                    </NavLink>

                    <NavLink to="/client/interventions" className="p-3 rounded hover:bg-[#176b68]">
                        Mes interventions
                    </NavLink>

                    <NavLink to="/client/interventions/new" className="p-3 rounded hover:bg-[#176b68]">
                        Nouvelle intervention
                    </NavLink>

                    <NavLink to="/client/sites" className="p-3 rounded hover:bg-[#176b68]">
                        Mes sites
                    </NavLink>

                    {/* <NavLink to="/client/profile" className="p-3 rounded hover:bg-[#176b68]">
                        Mon profil
                    </NavLink> */}

                </nav>

                <button
                    onClick={handleLogout}
                    className="absolute bottom-6 left-6 text-gray-300 hover:text-white"
                >
                    Déconnexion
                </button>

            </aside>

            {/* Main content */}
            <div className="flex-1 ml-64">

                <header className="h-20 bg-white border-b flex items-center justify-between px-8">

                    <div>
                        <h2 className="font-semibold text-[#173b46]">
                            Espace Client
                        </h2>
                        <p className="text-sm text-gray-500">
                            Gestion de vos interventions
                        </p>
                    </div>

                    <div>
                        <p className="font-semibold text-gray-800">
                            {user?.name || 'Client'}
                        </p>
                        <p className="text-xs text-gray-500">
                            Client
                        </p>
                    </div>

                </header>

                <main className="p-8">
                    <Outlet />
                </main>

            </div>

        </div>
    );
};

export default ClientLayout;
