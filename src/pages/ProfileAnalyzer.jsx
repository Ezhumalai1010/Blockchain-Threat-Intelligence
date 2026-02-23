import { useState } from 'react';
import {
    Search,
    Twitter,
    Instagram,
    Facebook,
    Activity,
    ShieldCheck,
    AlertCircle,
    Hash,
    Clock,
    CheckCircle2,
    XCircle,
    FileText,
    ExternalLink,
    Cpu,
    Database
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../services/api';

const RiskMeter = ({ score }) => {
    const getProgressColor = () => {
        if (score >= 80) return '#EF4444';
        if (score >= 60) return '#F59E0B';
        if (score >= 30) return '#10B981';
        return '#00C2FF';
    };

    const getLabel = () => {
        if (score >= 80) return 'CRITICAL';
        if (score >= 60) return 'HIGH RISK';
        if (score >= 30) return 'SUSPICIOUS';
        return 'LOW RISK';
    };

    return (
        <div className="flex flex-col items-center">
            <div className="relative w-48 h-48">
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="96" cy="96" r="88"
                        stroke="currentColor" strokeWidth="12" fill="transparent"
                        className="text-white/5"
                    />
                    <motion.circle
                        cx="96" cy="96" r="88"
                        stroke={getProgressColor()} strokeWidth="12" fill="transparent"
                        strokeDasharray={552.92}
                        initial={{ strokeDashoffset: 552.92 }}
                        animate={{ strokeDashoffset: 552.92 - (552.92 * score) / 100 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        strokeLinecap="round"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-5xl font-black tracking-tighter"
                    >
                        {score}
                    </motion.span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mt-1">Risk Score</span>
                </div>
            </div>
            <div className={`mt-6 px-6 py-2 rounded-full border border-current text-sm font-black tracking-widest ${score >= 80 ? 'text-danger bg-danger/10' :
                score >= 60 ? 'text-warning bg-warning/10' :
                    score >= 30 ? 'text-primary bg-primary/10' :
                        'text-success bg-success/10'
                }`}>
                {getLabel()}
            </div>
        </div>
    );
};

const MetricRow = ({ label, score }) => (
    <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-gray-400">
            <span>{label}</span>
            <span className={score > 70 ? 'text-danger' : score > 40 ? 'text-warning' : 'text-success'}>{score}%</span>
        </div>
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${score}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className={`h-full rounded-full ${score > 70 ? 'bg-danger' : score > 40 ? 'bg-warning' : 'bg-success'
                    }`}
            />
        </div>
    </div>
);

const ProfileAnalyzer = () => {
    const [profileId, setProfileId] = useState('');
    const [platform, setPlatform] = useState('twitter');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisResult, setAnalysisResult] = useState(null);

    const handleAnalyze = async (e) => {
        e.preventDefault();
        if (!profileId) return;

        setIsAnalyzing(true);
        setAnalysisResult(null);

        try {
            const result = await api.analyzeProfile(profileId, platform);
            setAnalysisResult(result);
        } catch (err) {
            console.error(err);
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Profile Intelligence Analyzer</h1>
                <p className="text-gray-400 mt-1">Deploy AI engine to evaluate profile risk and verify authenticity on blockchain.</p>
            </div>

            <div className="glass-card p-1">
                <form onSubmit={handleAnalyze} className="flex flex-col md:flex-row gap-4 p-4">
                    <div className="flex-1 relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={20} />
                        <input
                            type="text"
                            placeholder="Enter Username or Profile ID (e.g. @shadow_investor)"
                            value={profileId}
                            onChange={(e) => setProfileId(e.target.value)}
                            className="w-full bg-background border border-border rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-lg font-medium"
                        />
                    </div>

                    <div className="md:w-56">
                        <select
                            value={platform}
                            onChange={(e) => setPlatform(e.target.value)}
                            className="w-full h-full bg-background border border-border rounded-xl px-4 py-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all cursor-pointer font-bold uppercase text-xs tracking-widest text-gray-400"
                        >
                            <option value="twitter">X / Twitter</option>
                            <option value="instagram">Instagram</option>
                            <option value="facebook">Facebook</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        disabled={isAnalyzing || !profileId}
                        className="bg-primary hover:bg-primary-dark text-background font-black uppercase tracking-[0.2em] px-8 py-4 rounded-xl shadow-neon transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50 disabled:scale-100"
                    >
                        {isAnalyzing ? (
                            <>
                                <div className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin"></div>
                                Analyzing...
                            </>
                        ) : (
                            <>
                                Analyze Profile
                                <Activity size={18} />
                            </>
                        )}
                    </button>
                </form>
            </div>

            <AnimatePresence>
                {isAnalyzing && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="glass-card p-12 flex flex-col items-center justify-center text-center space-y-6"
                    >
                        <div className="relative">
                            <div className="w-24 h-24 border-4 border-primary/20 border-t-primary rounded-full animate-spin shadow-neon"></div>
                            <Cpu className="absolute inset-0 m-auto text-primary animate-pulse" size={32} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold tracking-tight mb-2">Engaging Neural Evaluation Engine</h3>
                            <p className="text-gray-400 max-w-md mx-auto">Cross-referencing behavioral patterns with blockchain historical data and network association clusters...</p>
                        </div>
                        <div className="flex gap-2 text-[10px] font-black tracking-widest text-primary uppercase">
                            <span className="animate-pulse">Parsing Metadata</span>
                            <span className="text-gray-600">|</span>
                            <span className="animate-pulse" style={{ animationDelay: '0.2s' }}>Scanning Transactions</span>
                            <span className="text-gray-600">|</span>
                            <span className="animate-pulse" style={{ animationDelay: '0.4s' }}>Analyzing Content</span>
                        </div>
                    </motion.div>
                )}

                {analysisResult && !isAnalyzing && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                    >
                        {/* Left: Overall Risk */}
                        <div className="lg:col-span-1 glass-card p-8 flex flex-col items-center justify-center border-t-4 border-t-current" style={{ color: analysisResult.riskScore > 70 ? '#EF4444' : '#00C2FF' }}>
                            <RiskMeter score={analysisResult.riskScore} />

                            <div className="mt-10 w-full space-y-4">
                                <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-border group hover:bg-white/10 transition-all">
                                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                        <CheckCircle2 size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400">AI Classification</h4>
                                        <p className="text-sm font-bold text-white">{analysisResult.classification}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-border group hover:bg-white/10 transition-all">
                                    <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center text-success">
                                        <ShieldCheck size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400">Blockchain Status</h4>
                                        <p className="text-sm font-bold text-white">Immutable Record Created</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Middle: Behavioral Breakdown */}
                        <div className="lg:col-span-1 glass-card p-8">
                            <h3 className="text-lg font-bold mb-8 flex items-center gap-2">
                                <Activity size={18} className="text-primary" />
                                Behavioral Analysis
                            </h3>
                            <div className="space-y-6">
                                <MetricRow label="Account Age Consistency" score={analysisResult.behavioralMetrics.accountAge} />
                                <MetricRow label="Posting Frequency Pattern" score={analysisResult.behavioralMetrics.postingFrequency} />
                                <MetricRow label="Follower/Followed Ratio" score={analysisResult.behavioralMetrics.followerRatio} />
                                <MetricRow label="Duplicate Content ID" score={analysisResult.behavioralMetrics.duplicateContent} />
                                <MetricRow label="Keyword Suspicion Index" score={analysisResult.behavioralMetrics.keywordSuspicion} />
                                <MetricRow label="Network Node Association" score={analysisResult.behavioralMetrics.networkAssociation} />
                            </div>
                        </div>

                        {/* Right: Blockchain Proof */}
                        <div className="lg:col-span-1 glass-card p-8 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-5">
                                <Database size={120} />
                            </div>

                            <h3 className="text-lg font-bold mb-8 flex items-center gap-2">
                                <Hash size={18} className="text-success" />
                                Evidence Logs
                            </h3>

                            <div className="space-y-6 relative z-10">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Record Hash Header</label>
                                    <div className="bg-background border border-border p-3 rounded-lg font-mono text-xs flex justify-between items-center text-gray-400">
                                        <span className="truncate mr-4">{analysisResult.blockchainProof.hash}</span>
                                        <ExternalLink size={14} className="shrink-0 cursor-pointer hover:text-primary transition-colors" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Transaction Signature</label>
                                    <div className="bg-background border border-border p-3 rounded-lg font-mono text-xs flex justify-between items-center text-gray-400">
                                        <span className="truncate mr-4">{analysisResult.blockchainProof.txId}</span>
                                        <ExternalLink size={14} className="shrink-0 cursor-pointer hover:text-primary transition-colors" />
                                    </div>
                                </div>

                                <div className="space-y-4 pt-4 border-t border-border">
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-2 text-xs text-gray-400">
                                            <Clock size={14} />
                                            <span>Log Timestamp</span>
                                        </div>
                                        <span className="text-xs font-bold">{new Date(analysisResult.blockchainProof.timestamp).toLocaleString()}</span>
                                    </div>

                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-2 text-xs text-gray-400">
                                            <Database size={14} />
                                            <span>Network Status</span>
                                        </div>
                                        <span className="text-xs font-bold text-success capitalize">Mainnet / Finalized</span>
                                    </div>
                                </div>

                                <div className="pt-4 grid grid-cols-2 gap-4">
                                    <button className="flex items-center justify-center gap-2 py-3 bg-white/5 border border-border rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all">
                                        <FileText size={16} />
                                        Report
                                    </button>
                                    <button className="flex items-center justify-center gap-2 py-3 bg-success/20 border border-success/40 text-success rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-success/30 transition-all">
                                        <ShieldCheck size={16} />
                                        Verify
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ProfileAnalyzer;
