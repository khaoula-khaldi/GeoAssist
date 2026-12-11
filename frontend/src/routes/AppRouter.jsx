
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Login from '../pages/Login';

import ClientLayout from '../layouts/ClientLayout';
import TechnicienLayout from '../layouts/TechnicienLayout';

import ClientDashboard from '../pages/client/ClientDashboard';
import ClientInterventions from '../pages/client/ClientInterventions';
import NewIntervention from '../pages/client/NewIntervention';
import ClientProfile from '../pages/client/ClientProfile';
import ClientSites from '../pages/client/ClientSites';
import SiteDetails from '../pages/client/SiteDetails';

import TechnicienDashboard from '../pages/technicien/TechnicienDashboard';
import TechnicienInterventions from '../pages/technicien/TechnicienInterventions';
import TechnicienLocalisation from '../pages/technicien/TechnicienLocalisation';
import TechnicienProfile from '../pages/technicien/TechnicienProfile';
import TechnicienMonIntervention from '../pages/technicien/TechnicienMonIntervention';

import ProtectedRoute from './ProtectedRoute';
import { useAuth } from '../context/AuthContext';

const AppRouter = () => {
    const { isAuthenticated, isLoading, user } = useAuth();

    if (isLoading) return <p>Chargement...</p>;

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/login"
                    element={
                        isAuthenticated
                            ? <Navigate to={`/${user.role}/dashboard`} replace />
                            : <Login />
                    }
                />

                <Route element={<ProtectedRoute role="client" />}>
                    <Route path="/client" element={<ClientLayout />}>
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="dashboard" element={<ClientDashboard />} />
                        <Route path="sites" element={<ClientSites />} />
                        <Route path="sites/:id" element={<SiteDetails />} />
                        <Route path="interventions" element={<ClientInterventions />} />
                        <Route path="interventions/new" element={<NewIntervention />} />
                        <Route path="profile" element={<ClientProfile />} />
                    </Route>
                </Route>

                <Route element={<ProtectedRoute role="technicien" />}>
                    <Route path="/technicien" element={<TechnicienLayout />}>
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="dashboard" element={<TechnicienDashboard />} />
                        <Route path="interventions" element={<TechnicienInterventions />} />
                        <Route path="mon-intervention" element={<TechnicienMonIntervention />} />
                        <Route path="localisation" element={<TechnicienLocalisation />} />
                        <Route path="profile" element={<TechnicienProfile />} />
                    </Route>
                </Route>

                <Route
                    path="/"
                    element={
                        <Navigate
                            to={
                                isAuthenticated
                                    ? `/${user.role}/dashboard`
                                    : '/login'
                            }
                            replace
                        />
                    }
                />

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
};

export default AppRouter;
