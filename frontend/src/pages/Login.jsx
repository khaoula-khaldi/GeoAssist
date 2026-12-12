
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        try {
            const user = await login(email, password);

            if (user.role === 'client') {
                navigate('/client');
            } else if (user.role === 'technicien') {
                navigate('/technicien');
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Email ou mot de passe incorrect'
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-white font-sans">

            <section className="hidden md:flex flex-col justify-between bg-gradient-to-br from-[#102f3c] via-[#14565d] to-[#176b68] text-white p-10 lg:p-14">

                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#38b6a3] flex items-center justify-center text-2xl font-bold shadow-lg">
                        G
                    </div>
                    <span className="text-2xl font-bold tracking-wide">
                        GeoAssist
                    </span>
                </div>

                <div className="max-w-lg">
                    <span className="inline-block text-[#55d6bd] text-xs font-bold tracking-[3px] mb-5">
                        GÉOLOCALISATION & INTERVENTIONS
                    </span>

                    <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
                        La gestion de vos interventions, simplifiée.
                    </h1>

                    <p className="text-gray-200 text-base lg:text-lg leading-8">
                        Suivez vos interventions, gérez vos équipes
                        et optimisez vos déplacements en temps réel.
                    </p>

                    <div className="flex items-center gap-3 mt-10">
                        <div className="w-10 h-1 rounded-full bg-[#38b6a3]" />
                        <div className="w-5 h-1 rounded-full bg-white/30" />
                        <div className="w-5 h-1 rounded-full bg-white/30" />
                    </div>
                </div>

                <p className="text-white/60 text-xs">
                    © 2026 GeoAssist. Tous droits réservés.
                </p>
            </section>

            <section className="flex items-center justify-center min-h-screen px-6 py-10 sm:px-12 lg:px-16">

                <div className="w-full max-w-md">

                    <div className="md:hidden flex items-center gap-3 mb-14">
                        <div className="w-11 h-11 rounded-xl bg-[#176b68] text-white flex items-center justify-center text-xl font-bold">
                            G
                        </div>
                        <span className="text-2xl font-bold text-[#176b68]">
                            GeoAssist
                        </span>
                    </div>

                    <div className="mb-9">
                        <span className="text-[#239c8b] text-xs font-bold tracking-[2px]">
                            BON RETOUR
                        </span>

                        <h2 className="text-3xl font-bold text-[#173b46] mt-4">
                            Connectez-vous
                        </h2>

                        <p className="text-[#829197] text-sm mt-3 leading-6">
                            Entrez vos identifiants pour accéder à votre espace.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="email"
                                className="text-sm font-semibold text-[#29434b]"
                            >
                                Adresse e-mail
                            </label>

                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="exemple@email.com"
                                required
                                className="w-full h-13 px-4 border border-gray-200 rounded-xl bg-gray-50/50 text-sm text-[#173b46] outline-none transition duration-200 focus:bg-white focus:border-[#239c8b] focus:ring-4 focus:ring-[#239c8b]/10"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="password"
                                className="text-sm font-semibold text-[#29434b]"
                            >
                                Mot de passe
                            </label>

                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Votre mot de passe"
                                required
                                className="w-full h-13 px-4 border border-gray-200 rounded-xl bg-gray-50/50 text-sm text-[#173b46] outline-none transition duration-200 focus:bg-white focus:border-[#239c8b] focus:ring-4 focus:ring-[#239c8b]/10"
                            />
                        </div>

                        {error && (
                            <p className="text-red-600 text-sm bg-red-50 border border-red-100 p-3 rounded-lg">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full h-13 bg-[#176b68] hover:bg-[#125653] text-white font-semibold rounded-xl shadow-lg shadow-[#176b68]/20 transition duration-200 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                        >
                            {isSubmitting ? 'Connexion...' : 'Se connecter'}
                        </button>
                    </form>

                    <div className="mt-10 pt-6 border-t border-gray-100">
                        <p className="text-center text-[#89979b] text-xs leading-6">
                            Besoin d'aide ? Contactez votre administrateur.
                        </p>
                    </div>

                </div>
            </section>
        </div>
    );
};

export default Login;
