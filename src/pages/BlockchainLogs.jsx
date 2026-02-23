import { useState, useEffect } from 'react';
import {
    Database,
    Hash,
    ShieldCheck,
    AlertTriangle,
    FileText,
    Download,
    Search,
    Filter,
    RefreshCw,
    ExternalLink,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';
import { api } from '../services/api';
import { motion } from 'framer-motion';

const BlockchainLogs = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [isVerifying, setIsVerifying] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.getBlockchainLogs();
                setData(res);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleVerify = (index) => {
        setIsVerifying(index);
        setTimeout(() => {
            setIsVerifying(null);
        }, 2000);
    };
    const handleBulkExport = () => {
    const logs =
        JSON.parse(localStorage.getItem("analyzedProfiles")) || [];

    let csv = "Profile,Risk Score,Hash\n";

    logs.forEach(log => {
        csv += `${log.profileId},${log.riskScore},${log.blockchainProof.hash}\n`;
    });

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "Blockchain_Bulk_Report.csv";
    document.body.appendChild(link);
    link.click();
};
const [logs, setLogs] = useState([]);

useEffect(() => {
  const storedLogs =
    JSON.parse(localStorage.getItem("analyzedProfiles")) || [];

  setLogs(storedLogs);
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
                    <h1 className="text-3xl font-bold tracking-tight">Blockchain Verification Logs</h1>
                    <p className="text-gray-400 mt-1">Immutable evidence chain for identity threat signatures.</p>
                </div>
                <div className="flex gap-4">
                    <button onClick={handleBulkExport}>
   BULK REPORT
</button>
                    <button className="bg-success text-background flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-lg hover:opacity-90 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                        <RefreshCw size={16} />
                        Sync Chain
                    </button>
                </div>
            </div>

            <div className="glass-card overflow-hidden">
                {/* Table Filters */}
                <div className="p-6 border-b border-border flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full md:w-96 group">
                        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            placeholder="Filter by Profile ID or Transaction Hash..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-background border border-border rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:border-primary transition-all text-sm font-medium"
                        />
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 px-3 py-2 bg-white/5 border border-border rounded-lg text-xs font-bold text-gray-400">
                            <Filter size={14} />
                            <span>Status: All</span>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-2 bg-white/5 border border-border rounded-lg text-xs font-bold text-gray-400">
                            <span>Type: Risk Score</span>
                        </div>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-white/5 text-gray-400 text-[10px] uppercase tracking-widest font-bold">
                            <tr>
                                <th className="px-6 py-4">Profile ID</th>
                                <th className="px-6 py-4 border-l border-border/5">Risk Score</th>
                                <th className="px-6 py-4 border-l border-border/5">Evidence Hash</th>
                                <th className="px-6 py-4 border-l border-border/5 text-center">Block Height</th>
                                <th className="px-6 py-4 border-l border-border/5 text-center">Status</th>
                                <th className="px-6 py-4 border-l border-border/5">Timestamp</th>
                                <th className="px-6 py-4 border-l border-border/5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {data.filter(log => log.profileId.includes(search) || log.hash.includes(search)).map((log, i) => (
                                <tr key={i} className="hover:bg-white/5 transition-colors group">
                                    <td className="px-6 py-4">
                                        <span className="text-sm font-bold text-white group-hover:text-primary transition-colors">{log.profileId}</span>
                                    </td>
                                    <td className="px-6 py-4 border-l border-border/5">
                                        <div className={`text-sm font-mono font-bold ${log.riskScore > 80 ? 'text-danger' : log.riskScore > 50 ? 'text-warning' : 'text-success'
                                            }`}>
                                            {log.riskScore}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 border-l border-border/5">
                                        <div className="flex items-center gap-2 group/hash">
                                            <span className="text-[10px] font-mono text-gray-500 group-hover:text-gray-300 transition-colors uppercase tracking-widest">{log.hash}</span>
                                            <ExternalLink size={12} className="text-gray-600 hidden group-hover/hash:block cursor-pointer hover:text-primary" />
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 border-l border-border/5 text-center">
                                        <span className="text-xs font-bold text-gray-500">{log.blockNumber.toLocaleString()}</span>
                                    </td>
                                    <td className="px-6 py-4 border-l border-border/5 text-center">
                                        <div className="flex items-center justify-center text-success gap-1 text-[10px] font-bold uppercase tracking-tighter">
                                            <ShieldCheck size={14} />
                                            <span>Immutable</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 border-l border-border/5">
                                        <span className="text-xs text-gray-500 font-medium">{log.timestamp}</span>
                                    </td>
                                    <td className="px-6 py-4 border-l border-border/5 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => handleVerify(i)}
                                                className={`p-2 rounded border border-border transition-all ${isVerifying === i ? 'bg-success/20 text-success border-success/40' : 'hover:bg-white/5 text-gray-500 hover:text-white'
                                                    }`}
                                                title="Re-verify Integrity"
                                            >
                                                {isVerifying === i ? <RefreshCw size={14} className="animate-spin" /> : <ShieldCheck size={14} />}
                                            </button>
                                            <button className="p-2 rounded border border-border hover:bg-white/5 text-gray-500 hover:text-white transition-all" title="View Full JSON">
                                                <FileText size={14} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination UI */}
                <div className="p-6 border-t border-border flex items-center justify-between">
                    <p className="text-xs text-gray-500">
  Showing  
  <span className="text-white font-bold">
    {logs.length > 0 ? `1-${logs.length}` : "0"}
  </span> 
  of 
  <span className="text-white font-bold">
    {logs.length}
  </span> 
  records
</p>
                    <div className="flex gap-2">
                        <button className="p-2 rounded border border-border text-gray-600 hover:text-white hover:bg-white/5 disabled:opacity-30" disabled>
                            <ChevronLeft size={16} />
                        </button>
                        <div className="flex items-center gap-1">
                            {[1, 2, 3, '...', 12].map((n, i) => (
                                <button key={i} className={`w-8 h-8 rounded text-xs font-bold border transition-all ${n === 1 ? 'bg-primary/20 border-primary/50 text-primary' : 'border-border text-gray-500 hover:text-white hover:border-white/20'
                                    }`}>
                                    {n}
                                </button>
                            ))}
                        </div>
                        <button className="p-2 rounded border border-border text-gray-600 hover:text-white hover:bg-white/5">
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlockchainLogs;
