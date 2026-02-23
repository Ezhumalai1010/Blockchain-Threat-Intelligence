import { useState, useEffect } from 'react';
import {
    Network,
    Users,
    Activity,
    Target,
    AlertTriangle,
    Maximize2,
    Download,
    Filter,
    RefreshCw,
    Zap
} from 'lucide-react';
import { motion } from 'framer-motion';
import { api } from '../services/api';

const NetworkIntelligence = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedNode, setSelectedNode] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.getNetworkGraph();
                setData(res);
                setSelectedNode(res.nodes[0]);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);
    const handleExportGraph = () => {
    const graphData = {
        nodes: ["bot_master", "node_1", "node_2"],
        exportedAt: new Date().toISOString()
    };

    const blob = new Blob(
        [JSON.stringify(graphData, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "Network_Graph.json";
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
                    <h1 className="text-3xl font-bold tracking-tight">Network Intelligence</h1>
                    <p className="text-gray-400 mt-1">Analyzing coordinated bot activity and suspicious cluster propagation.</p>
                </div>
                <div className="flex gap-4">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-border rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all text-gray-400 hover:text-white">
                        <Filter size={16} />
                        Filter Clusters
                    </button>
                    <button onClick={handleExportGraph} className="flex items-center gap-2 px-4 py-2 bg-primary/20 border border-primary/40 text-primary rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-primary/30 transition-all">
                        <Download size={16} />
                        Export Graph
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Left: Metrics Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="glass-card p-6">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-6 flex items-center gap-2">
                            <Zap size={16} />
                            Cluster Metrics
                        </h3>
                        <div className="space-y-6">
                            <div className="space-y-1">
                                <p className="text-xs text-gray-500 font-bold">CLUSTER STRENGTH</p>
                                <div className="flex justify-between items-end">
                                    <span className="text-2xl font-bold text-danger">88.4</span>
                                    <span className="text-xs text-danger/60 font-medium mb-1">+5.2%</span>
                                </div>
                            </div>
                            <div className="space-y-1">
                                <p className="text-xs text-gray-500 font-bold">COORDINATED RATIO</p>
                                <div className="flex justify-between items-end">
                                    <span className="text-2xl font-bold text-warning">0.72</span>
                                    <span className="text-xs text-warning/60 font-medium mb-1">Critical</span>
                                </div>
                            </div>
                            <div className="space-y-1">
                                <p className="text-xs text-gray-500 font-bold">BOT PROBABILITY %</p>
                                <div className="flex justify-between items-end">
                                    <span className="text-2xl font-bold text-danger">92%</span>
                                    <span className="text-xs text-danger/60 font-medium mb-1">Extreme</span>
                                </div>
                            </div>
                        </div>
                        <button className="w-full mt-8 py-3 bg-white/5 border border-border rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                            <RefreshCw size={14} />
                            Re-Scan Network
                        </button>
                    </div>

                    <div className="glass-card p-6">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Selected Node</h3>
                        {selectedNode ? (
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${selectedNode.risk === 'High' ? 'bg-danger/10 text-danger border border-danger/20' :
                                            selectedNode.risk === 'Medium' ? 'bg-warning/10 text-warning border border-warning/20' :
                                                'bg-success/10 text-success border border-success/20'
                                        }`}>
                                        <Target size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold">{selectedNode.id}</p>
                                        <p className={`text-[10px] uppercase font-black tracking-widest ${selectedNode.risk === 'High' ? 'text-danger' :
                                                selectedNode.risk === 'Medium' ? 'text-warning' :
                                                    'text-success'
                                            }`}>{selectedNode.risk} Risk</p>
                                    </div>
                                </div>
                                <div className="pt-4 border-t border-border space-y-2">
                                    <div className="flex justify-between text-xs">
                                        <span className="text-gray-500">Connections</span>
                                        <span className="font-bold">42</span>
                                    </div>
                                    <div className="flex justify-between text-xs">
                                        <span className="text-gray-500">Influence Score</span>
                                        <span className="font-bold">8.4 / 10</span>
                                    </div>
                                </div>
                                <button className="w-full btn-primary text-xs py-2 mt-2">Deep Analyze</button>
                            </div>
                        ) : (
                            <p className="text-xs text-gray-500">Select a node in the graph to view details.</p>
                        )}
                    </div>
                </div>

                {/* Right: Graph Visualization */}
                <div className="lg:col-span-3 glass-card relative min-h-[600px] overflow-hidden group">
                    {/* Graph Background UI */}
                    <div className="absolute inset-0 pointer-events-none opacity-20" style={{
                        backgroundImage: 'radial-gradient(rgba(0,194,255,0.1) 1px, transparent 1px)',
                        backgroundSize: '40px 40px'
                    }}></div>

                    <div className="absolute top-6 left-6 z-10">
                        <div className="flex items-center gap-3 bg-background/80 backdrop-blur border border-border px-4 py-2 rounded-lg">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-danger"></div>
                                <span className="text-[10px] font-bold text-gray-400">High Risk Bots</span>
                            </div>
                            <div className="flex items-center gap-2 pl-4 border-l border-border">
                                <div className="w-2 h-2 rounded-full bg-warning"></div>
                                <span className="text-[10px] font-bold text-gray-400">Suspicious Nodes</span>
                            </div>
                        </div>
                    </div>

                    <div className="absolute top-6 right-6 z-10">
                        <button className="p-2 bg-background/80 backdrop-blur border border-border rounded-lg text-gray-400 hover:text-primary transition-all">
                            <Maximize2 size={18} />
                        </button>
                    </div>

                    {/* Interactive Graph Simulation (Animated SVG) */}
                    <div className="absolute inset-0 flex items-center justify-center p-12">
                        <svg viewBox="0 0 800 500" className="w-full h-full">
                            {/* Lines (Links) */}
                            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
                                <line x1="400" y1="250" x2="250" y2="150" stroke="#EF4444" strokeWidth="1" strokeDasharray="4 2" className="opacity-40" />
                                <line x1="400" y1="250" x2="550" y2="150" stroke="#EF4444" strokeWidth="1" strokeDasharray="4 2" className="opacity-40" />
                                <line x1="400" y1="250" x2="400" y2="100" stroke="#EF4444" strokeWidth="1" strokeDasharray="4 2" className="opacity-40" />
                                <line x1="250" y1="150" x2="150" y2="200" stroke="#F59E0B" strokeWidth="0.5" className="opacity-30" />
                                <line x1="250" y1="150" x2="180" y2="100" stroke="#F59E0B" strokeWidth="0.5" className="opacity-30" />
                                <line x1="550" y1="150" x2="650" y2="200" stroke="#F59E0B" strokeWidth="0.5" className="opacity-30" />
                                <line x1="400" y1="100" x2="350" y2="40" stroke="#10B981" strokeWidth="0.5" className="opacity-30" />
                                <line x1="400" y1="100" x2="450" y2="40" stroke="#10B981" strokeWidth="0.5" className="opacity-30" />
                            </motion.g>

                            {/* Nodes */}
                            {/* Central Node */}
                            <motion.g
                                onClick={() => setSelectedNode(data.nodes[0])}
                                className="cursor-pointer"
                                whileHover={{ scale: 1.1 }}
                            >
                                <circle cx="400" cy="250" r="24" className="fill-background stroke-danger stroke-2 shadow-neon animate-pulse-neon" />
                                <path d="M400,238 V262 M388,250 H412" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
                                <text x="400" y="290" textAnchor="middle" fill="#EF4444" fontSize="10" fontWeight="bold">BOT MASTER</text>
                            </motion.g>

                            {/* Cluster 1 Nodes */}
                            {[
                                { x: 250, y: 150, risk: '#EF4444', label: 'Relay-01' },
                                { x: 550, y: 150, risk: '#EF4444', label: 'Relay-02' },
                                { x: 400, y: 100, risk: '#F59E0B', label: 'Suspicious-A' },
                            ].map((node, i) => (
                                <motion.g
                                    key={i}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.2 + i * 0.1 }}
                                    whileHover={{ scale: 1.2 }}
                                    className="cursor-pointer"
                                    onClick={() => setSelectedNode({ id: node.label, risk: node.risk === '#EF4444' ? 'High' : 'Medium' })}
                                >
                                    <circle cx={node.x} cy={node.y} r="12" fill={`${node.risk}20`} stroke={node.risk} strokeWidth="1.5" />
                                    <text x={node.x} y={node.y + 25} textAnchor="middle" fill="#6B7280" fontSize="8" fontWeight="bold">{node.label}</text>
                                </motion.g>
                            ))}

                            {/* Leaf Nodes */}
                            {[
                                { x: 150, y: 200, risk: '#F59E0B' },
                                { x: 180, y: 100, risk: '#F59E0B' },
                                { x: 650, y: 200, risk: '#10B981' },
                                { x: 350, y: 40, risk: '#10B981' },
                                { x: 450, y: 40, risk: '#10B981' },
                            ].map((node, i) => (
                                <motion.circle
                                    key={i}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5 + i * 0.05 }}
                                    cx={node.x} cy={node.y} r="4" fill={node.risk} className="opacity-60"
                                />
                            ))}
                        </svg>
                    </div>

                    <div className="absolute bottom-6 left-6 z-10 flex gap-2">
                        <div className="bg-background/80 backdrop-blur border border-border px-3 py-1 rounded text-[10px] font-bold text-success uppercase tracking-widest">
                            Live Feed Connected
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NetworkIntelligence;
