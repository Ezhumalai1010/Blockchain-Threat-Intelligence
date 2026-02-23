import { useState, useEffect } from 'react';
import {
    Users,
    AlertTriangle,
    Network,
    Database,
    ArrowUpRight,
    ArrowDownRight,
    ShieldCheck,
    Zap
} from 'lucide-react';
import {
    PieChart, Pie, Cell,
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area
} from 'recharts';
import { api } from '../services/api';
import { motion } from 'framer-motion';

const StatCard = ({ icon: Icon, label, value, trend, trendValue, colorClass }) => (
    <div className="glass-card p-6 border-b-2 border-b-transparent hover:border-b-primary transition-all group">
        <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-xl bg-white/5 ${colorClass}`}>
                <Icon size={24} />
            </div>
            <div className={`flex items-center gap-1 text-xs font-bold ${trend === 'up' ? 'text-success' : 'text-danger'}`}>
                {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {trendValue}%
            </div>
        </div>
        <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">{label}</p>
        <h3 className="text-3xl font-bold mt-1 tracking-tight">{value.toLocaleString()}</h3>
    </div>
);

const Dashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.getDashboardMetrics();
                setData(res);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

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
                    <h1 className="text-3xl font-bold tracking-tight">Intelligence Overview</h1>
                    <p className="text-gray-400 mt-1">Real-time threat monitoring and blockchain verification status.</p>
                </div>
                <div className="bg-primary/10 border border-primary/20 px-4 py-2 rounded-lg flex items-center gap-3">
                    <div className="w-2 h-2 bg-success rounded-full animate-pulse shadow-[0_0_8px_#10B981]"></div>
                    <span className="text-xs font-bold uppercase tracking-widest text-primary">Live Intake System Active</span>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    icon={Users}
                    label="Total Profiles Analyzed"
                    value={data.metrics.totalProfiles}
                    trend="up"
                    trendValue={12.5}
                    colorClass="text-primary"
                />
                <StatCard
                    icon={AlertTriangle}
                    label="High Risk Profiles"
                    value={data.metrics.highRiskProfiles}
                    trend="up"
                    trendValue={5.2}
                    colorClass="text-danger"
                />
                <StatCard
                    icon={Network}
                    label="Suspicious Networks"
                    value={data.metrics.suspiciousNetworks}
                    trend="down"
                    trendValue={2.4}
                    colorClass="text-warning"
                />
                <StatCard
                    icon={Database}
                    label="Blockchain Records"
                    value={data.metrics.blockchainRecords}
                    trend="up"
                    trendValue={8.9}
                    colorClass="text-success"
                />
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass-card p-6">
                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                        <Zap size={18} className="text-primary" />
                        Weekly Threat Activity
                    </h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data.weeklyThreatData}>
                                <defs>
                                    <linearGradient id="colorThreat" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#00C2FF" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#00C2FF" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="day" stroke="#4B5563" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#4B5563" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#121826', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}
                                    itemStyle={{ color: '#00C2FF' }}
                                />
                                <Area type="monotone" dataKey="threats" stroke="#00C2FF" strokeWidth={3} fillOpacity={1} fill="url(#colorThreat)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card p-6">
                    <h3 className="text-lg font-bold mb-6">Risk Distribution</h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data.riskDistribution}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {data.riskDistribution.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#121826', border: '1px solid rgba(255,255,255,0.1)' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-3 mt-4">
                        {data.riskDistribution.map((item, i) => (
                            <div key={i} className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-2.4 h-2.4 rounded-full" style={{ backgroundColor: item.color }}></div>
                                    <span className="text-gray-400">{item.name}</span>
                                </div>
                                <span className="font-bold">{item.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Recent Activity Table */}
            <div className="glass-card overflow-hidden">
                <div className="p-6 flex justify-between items-center border-b border-border">
                    <h3 className="text-lg font-bold">Recent Intake Activity</h3>
                    <button className="text-primary text-xs font-bold uppercase tracking-widest hover:underline">View All Records</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-white/5 text-gray-400 text-[10px] uppercase tracking-widest font-bold">
                            <tr>
                                <th className="px-6 py-4">Transaction ID</th>
                                <th className="px-6 py-4">Profile ID</th>
                                <th className="px-6 py-4">Risk Score</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Timestamp</th>
                                <th className="px-6 py-4 text-center">Verification</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {data.recentActivity.map((activity, i) => (
                                <tr key={i} className="hover:bg-white/5 transition-colors group">
                                    <td className="px-6 py-4 text-sm font-mono text-gray-500 group-hover:text-primary transition-colors">{activity.id}</td>
                                    <td className="px-6 py-4 text-sm font-bold">{activity.profileId}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="flex-1 h-1.5 w-16 bg-white/5 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full rounded-full"
                                                    style={{
                                                        width: `${activity.riskScore}%`,
                                                        backgroundColor: activity.riskScore > 80 ? '#EF4444' : activity.riskScore > 50 ? '#F59E0B' : '#10B981'
                                                    }}
                                                ></div>
                                            </div>
                                            <span className="text-sm font-bold">{activity.riskScore}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-widest ${activity.category === 'Critical' ? 'bg-danger/20 text-danger border border-danger/30' :
                                                activity.category === 'High' ? 'bg-danger/10 text-danger border border-danger/30' :
                                                    activity.category === 'Medium' ? 'bg-warning/10 text-warning border border-warning/30' :
                                                        'bg-success/10 text-success border border-success/30'
                                            }`}>
                                            {activity.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-xs text-gray-500 font-medium">{activity.timestamp}</td>
                                    <td className="px-6 py-4 text-center">
                                        {activity.verified ? (
                                            <div className="flex items-center justify-center text-success gap-1 text-[10px] font-bold uppercase">
                                                <ShieldCheck size={14} />
                                                <span>Verified</span>
                                            </div>
                                        ) : (
                                            <div className="flex items-center justify-center text-gray-600 gap-1 text-[10px] font-bold uppercase">
                                                <AlertTriangle size={14} />
                                                <span>Pending</span>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
