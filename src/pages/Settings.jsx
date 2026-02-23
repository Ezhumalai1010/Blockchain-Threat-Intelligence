import {
    Settings as SettingsIcon,
    Shield,
    User,
    Bell,
    Database,
    Cpu,
    Lock,
    Eye,
    Activity,
    Github,
    Info
} from 'lucide-react';

const Settings = () => {
    const sections = [
        {
            icon: User,
            title: 'Investigator Profile',
            desc: 'Security credentials and identity information.',
            items: ['Profile Metadata', 'Authorization Tokens', 'Access History']
        },
        {
            icon: Cpu,
            title: 'AI Engine Configuration',
            desc: 'Sensitivity thresholds for neural risk scoring.',
            items: ['Detection Thresholds', 'Platform Scrapers', 'Neural Model Selection']
        },
        {
            icon: Database,
            title: 'Blockchain Hub',
            desc: 'Node connection settings and network synchronization.',
            items: ['Node Endpoint', 'Gas Optimization', 'Private Key Management']
        },
        {
            icon: Shield,
            title: 'System Security',
            desc: 'MFA, encryption, and audit log policies.',
            items: ['Multi-Factor Auth', 'Session Auto-Logout', 'Encrypted Local Cache']
        }
    ];

    return (
        <div className="max-w-4xl space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">System Configuration</h1>
                <p className="text-gray-400 mt-1">Manage global parameters for the ChainGuard AI Intelligence Suite.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {sections.map((section, i) => (
                    <div key={i} className="glass-card p-6 border-t-2 border-t-primary/20 hover:border-t-primary transition-all">
                        <div className="flex gap-4 mb-6">
                            <div className="p-3 bg-primary/10 rounded-xl text-primary h-fit">
                                <section.icon size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold">{section.title}</h3>
                                <p className="text-xs text-gray-400 mt-1">{section.desc}</p>
                            </div>
                        </div>
                        <ul className="space-y-3">
                            {section.items.map((item, j) => (
                                <li key={j} className="flex justify-between items-center group cursor-pointer">
                                    <span className="text-sm text-gray-500 group-hover:text-white transition-colors">{item}</span>
                                    <div className="w-8 h-4 bg-white/5 border border-border rounded-full relative transition-all group-hover:border-primary/50">
                                        <div className="absolute left-1 top-1 w-2 h-2 bg-gray-600 rounded-full group-hover:bg-primary transition-all"></div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <button className="w-full mt-8 py-2 border border-border rounded-lg text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-white hover:bg-white/5 transition-all">
                            Configure Details
                        </button>
                    </div>
                ))}
            </div>

            <div className="glass-card p-8 flex flex-col items-center text-center space-y-4 border-dashed border-2">
                <Info className="text-gray-600" size={32} />
                <div>
                    <h4 className="text-sm font-black uppercase tracking-[0.3em] text-gray-500">System Information</h4>
                    <p className="text-xs text-gray-600 mt-2 font-mono">ChainGuard Engine v2.4.0-stable | Node: 0x82...1ac | AI-Model: NeuroGuard-B9</p>
                </div>
                <div className="flex gap-6 pt-4">
                    <button className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-primary transition-colors">Developer Documentation</button>
                    <button className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-primary transition-colors">API Endpoints</button>
                    <button className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-primary transition-colors">Submit System Log</button>
                </div>
            </div>
        </div>
    );
};

export default Settings;
