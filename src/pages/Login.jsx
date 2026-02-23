import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert, Lock, User, Key, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
    const [investigatorId, setInvestigatorId] = useState('ADMIN-001');
    const [password, setPassword] = useState('password');
    const [otp, setOtp] = useState('123456');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            await login(investigatorId, password);
            navigate('/');
        } catch (err) {
            setError('Invalid investigator ID or password');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4 overflow-hidden relative">
            {/* Background Decor */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-danger/5 rounded-full blur-[120px]"></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md"
            >
                <div className="flex flex-col items-center mb-10">
                    <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-neon-strong mb-4">
                        <ShieldAlert size={36} className="text-background" />
                    </div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2">ChainGuard AI</h1>
                    <p className="text-gray-400 text-sm font-medium uppercase tracking-widest">Authorized Access Only</p>
                </div>

                <div className="glass-card p-8 border-t-2 border-t-primary/50 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>

                    <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                        {error && (
                            <div className="bg-danger/10 border border-danger/50 text-danger text-sm p-3 rounded flex items-center gap-2">
                                <ShieldAlert size={16} />
                                {error}
                            </div>
                        )}

                        <div className="space-y-1.5">
                            <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Investigator ID</label>
                            <div className="relative group">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={18} />
                                <input
                                    type="text"
                                    value={investigatorId}
                                    onChange={(e) => setInvestigatorId(e.target.value)}
                                    className="input-field w-full pl-10"
                                    placeholder="ID-8829-X"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Security Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={18} />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="input-field w-full pl-10"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-bold uppercase tracking-wider text-gray-400">MFA Code (OTP)</label>
                            <div className="relative group">
                                <Key className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={18} />
                                <input
                                    type="text"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    className="input-field w-full pl-10"
                                    placeholder="123456"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full btn-primary flex items-center justify-center gap-2 py-3 active:scale-[0.98] transition-all"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    Authenticate Securely
                                    <ArrowRight size={18} />
                                </>
                            )}
                        </button>
                    </form>
                </div>

                <div className="mt-8 text-center px-4">
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest leading-loose">
                        System monitored by ChainGuard Intelligence Protocol.<br />
                        Unauthorized access attempts are logged and reported to Federal IT Security.
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
