import { useState, useEffect } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    Cell, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import {
    Activity,
    BarChart3,
    Globe,
    Hash,
    TrendingUp,
    Filter,
    Download,
    Calendar,
    Layers,
    Search
} from 'lucide-react';
import { api } from '../services/api';

const RiskAnalytics = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.getRiskAnalytics();
                setData(res);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);
    const handleExport = () => {
    const analyzedProfiles =
        JSON.parse(localStorage.getItem("analyzedProfiles")) || [];

    let csv = "Investigated Profiles\n\n";
    csv += "Profile,Platform,Risk Score\n";

    analyzedProfiles.forEach(p => {
        csv += `${p.profileId},${p.platform},${p.riskScore}\n`;
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "Investigation_Report.csv");
    document.body.appendChild(link);
    link.click();
};
    if (loading) {
        return (
            <div className="h-96 flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Advanced Risk Analytics</h1>
                    <p className="text-gray-400 mt-1">Holistic view of threat vectors and keyword propagation across platforms.</p>
                </div>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2 bg-white/5 border border-border px-4 py-2 rounded-lg text-xs font-bold text-gray-400">
                        <Calendar size={14} />
                        <span>Last 30 Days</span>
                    </div>
                    <button
                        onClick={handleExport}
                        className="flex items-center gap-2 px-4 py-2 bg-primary text-background rounded-lg text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-all shadow-neon"
                    >
                        <Download size={16} />
                        Export Dataset
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Top High Risk Accounts */}
                <div className="lg:col-span-2 glass-card p-6">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-lg font-bold flex items-center gap-2">
                            <TrendingUp size={18} className="text-danger" />
                            High-Risk Intensity Ranking
                        </h3>
                        <button className="text-xs font-bold text-primary uppercase tracking-widest">Global Ranking</button>
                    </div>
                    <div className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data.topHighRisk}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="profileId" stroke="#4B5563" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#4B5563" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                    contentStyle={{ backgroundColor: '#121826', border: '1px solid rgba(255,255,255,0.1)' }}
                                />
                                <Bar dataKey="riskScore" radius={[4, 4, 0, 0]}>
                                    {data.topHighRisk.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.riskScore > 90 ? '#EF4444' : '#F59E0B'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-6 p-4 bg-white/5 rounded-xl border border-border">
                        <p className="text-xs text-gray-500 leading-relaxed italic">
                            * Data shows profile risk intensity based on metadata behavioral signatures and cross-platform verification logs.
                            Current trend indicates a <span className="text-danger font-bold">14% increase</span> in high-intensity bot nets this month.
                        </p>
                    </div>
                </div>

                {/* Platform Distribution Radar */}
                <div className="glass-card p-6 flex flex-col">
                    <h3 className="text-lg font-bold mb-8 flex items-center gap-2">
                        <Globe size={18} className="text-primary" />
                        Threat Heatmap
                    </h3>
                    <div className="h-[300px] flex-1">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart data={data.platformDistribution}>
                                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                                <PolarAngleAxis dataKey="name" stroke="#4B5563" fontSize={10} />
                                <PolarRadiusAxis stroke="#4B5563" fontSize={10} axisLine={false} tick={false} />
                                <Radar
                                    name="Threat Concentration"
                                    dataKey="count"
                                    stroke="#00C2FF"
                                    fill="#00C2FF"
                                    fillOpacity={0.3}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-3 mt-4">
                        {data.platformDistribution.map((p, i) => (
                            <div key={i} className="flex justify-between items-center text-sm font-medium">
                                <span className="text-gray-400">{p.name}</span>
                                <span className="font-bold">{p.count} Active Threats</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Keyword Intelligence */}
                <div className="glass-card p-6">
                    <h3 className="text-lg font-bold mb-8 flex items-center gap-2">
                        <Hash size={18} className="text-warning" />
                        Keyword Intelligence Heatmap
                    </h3>
                    <div className="flex flex-wrap gap-3">
                        {data.keywordHeatmap.map((k, i) => (
                            <div
                                key={i}
                                className="px-4 py-2 rounded-lg border border-border group hover:border-primary/50 transition-all flex items-center gap-2 cursor-pointer"
                                style={{
                                    backgroundColor: `rgba(0, 194, 255, ${k.weight / 200})`,
                                }}
                            >
                                <span className="text-sm font-bold">{k.word}</span>
                                <span className="text-[10px] text-gray-500 font-black tracking-widest">{k.weight}%</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 pt-6 border-t border-border flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <Layers size={16} className="text-gray-500" />
                            <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">Propagation Depth</span>
                        </div>
                        <div className="h-1.5 w-32 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full w-[70%] bg-primary rounded-full"></div>
                        </div>
                    </div>
                </div>

                {/* Live Risk Feed Simulation */}
                <div className="glass-card p-6 border-l-4 border-l-danger">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold flex items-center gap-2">
                            <Activity size={18} className="text-danger animate-pulse" />
                            Real-time High Risk Feed
                        </h3>
                        <span className="px-2 py-0.5 bg-danger/10 text-danger text-[10px] font-black uppercase tracking-widest rounded border border-danger/20">Critical Alert</span>
                    </div>
                    <div className="space-y-4">
                        {[
                            { user: '@bot_001', msg: 'Coordination attempt detected in Cluster-B', time: '12s ago' },
                            { user: '@shadow_alpha', msg: 'Multiple account creations from same VPN IP', time: '45s ago' },
                            { user: '@crypto_pump_x', msg: 'Suspicious keyword propagation spike', time: '1m ago' },
                        ].map((alert, i) => (
                            <div key={i} className="flex gap-4 p-3 bg-white/5 rounded-xl border border-border hover:bg-white/10 transition-all cursor-pointer group">
                                <div className="w-1.5 h-auto bg-danger/50 rounded-full"></div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <span className="text-xs font-bold text-gray-300 group-hover:text-primary transition-colors">{alert.user}</span>
                                        <span className="text-[10px] text-gray-500 font-medium">{alert.time}</span>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-1">{alert.msg}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-6 py-3 border border-border rounded-xl text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-white hover:bg-white/5 transition-all flex items-center justify-center gap-2">
                        <Search size={14} />
                        Monitor Full Feed
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RiskAnalytics;
