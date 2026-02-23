import { useState } from 'react';
import { jsPDF } from "jspdf";
import {
    Filter,
    FileText,
    Download,
    Plus,
    Search,
    Calendar,
    User,
    Archive,
    MoreVertical,
    CheckCircle2,
    Clock,
    Share2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Reports = () => {

    const [isGenerating, setIsGenerating] = useState(false);
    const [success, setSuccess] = useState(false);

    const mockReports = [
        { id: 'REP-2024-001', name: 'Identity Threat Cluster Beta-9', type: 'Intelligence Brief', date: '2024-05-20', status: 'Finalized', investigator: 'J. Doe' },
        { id: 'REP-2024-002', name: 'Profile Analysis - @shadow_user', type: 'Investigation Record', date: '2024-05-19', status: 'Finalized', investigator: 'A. Smith' },
        { id: 'REP-2024-003', name: 'Weekly Bot Propagation Summary', type: 'Analytical Report', date: '2024-05-15', status: 'Archived', investigator: 'J. Doe' },
        { id: 'REP-2024-004', name: 'Blockchain Evidence Log - TX-982', type: 'Blockchain Proof', date: '2024-05-10', status: 'Finalized', investigator: 'K. Miller' },
    ];

    // ✅ Generate Simulation
    const handleGenerate = () => {
        setIsGenerating(true);
        setSuccess(false);

        setTimeout(() => {
            setIsGenerating(false);
            setSuccess(true);

            setTimeout(() => setSuccess(false), 3000);
        }, 2500);
    };

    const handleDownloadPDF = (report) => {

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("CHAIN GUARD AI", 20, 20);

    doc.setFontSize(14);
    doc.text("Investigation Report", 20, 30);

    doc.setFontSize(12);
    doc.text(`Report ID: ${report.id}`, 20, 45);
    doc.text(`Title: ${report.name}`, 20, 55);
    doc.text(`Type: ${report.type}`, 20, 65);
    doc.text(`Status: ${report.status}`, 20, 75);
    doc.text(`Investigator: ${report.investigator}`, 20, 85);
    doc.text(`Date: ${report.date}`, 20, 95);

    doc.text(" ", 20, 105);
    doc.text("Threat Intelligence Summary:", 20, 115);

    doc.setFontSize(10);
    doc.text(
        "This report contains AI-driven behavioral analytics,",
        20,
        125
    );
    doc.text(
        "network intelligence mapping and blockchain-backed validation.",
        20,
        132
    );

    doc.text(`Generated At: ${new Date().toLocaleString()}`, 20, 145);

    doc.save(`${report.id}.pdf`);
};

    return (
        <div className="space-y-8">

            {/* Header */}
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        Investigation Reports
                    </h1>
                    <p className="text-gray-400 mt-1">
                        Generate official intelligence briefs and blockchain-backed evidence records.
                    </p>
                </div>

                <button
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    className="btn-primary flex items-center gap-2 group"
                >
                    {isGenerating ? (
                        <div className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                        <Plus size={20} className="group-hover:rotate-90 transition-transform" />
                    )}
                    {isGenerating ? 'Synthesizing...' : 'New Investigation Report'}
                </button>
            </div>

            {/* Success Toast */}
            <AnimatePresence>
                {success && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="fixed top-24 right-8 bg-green-500/20 border border-green-500/50 text-green-400 p-4 rounded-xl flex items-center gap-3 shadow-lg z-[100]"
                    >
                        <CheckCircle2 size={24} />
                        <div>
                            <p className="font-bold">Summary Report Generated</p>
                            <p className="text-xs uppercase font-black tracking-widest mt-1">
                                Added to intelligence repository
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Search Bar */}
            <div className="flex items-center gap-4 bg-white/5 border border-border rounded-xl p-4">
                <Search size={20} className="text-gray-500" />
                <input
                    type="text"
                    placeholder="Search archived reports..."
                    className="flex-1 bg-transparent border-none focus:outline-none text-sm font-medium"
                />
                <div className="h-6 w-[1px] bg-border mx-2"></div>
                <button className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-white transition-colors">
                    <Filter size={14} />
                    Sort By: Newest
                </button>
            </div>

            {/* Reports Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {mockReports.map((report, i) => (

                    <motion.div
                        key={i}
                        whileHover={{ y: -4 }}
                        className="glass-card p-6 border-l-2 border-l-transparent hover:border-l-primary transition-all group"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-white/5 rounded-xl text-primary group-hover:bg-primary/10 transition-all">
                                <FileText size={24} />
                            </div>
                            <MoreVertical size={20} />
                        </div>

                        <div className="space-y-4">
                            <div>
                                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">
                                    {report.id}
                                </p>
                                <h4 className="text-lg font-bold group-hover:text-primary transition-colors">
                                    {report.name}
                                </h4>
                                <p className="text-xs text-gray-400 uppercase font-black tracking-tighter mt-1">
                                    {report.type}
                                </p>
                            </div>

                            <div className="flex justify-between items-center py-4 border-y border-border/50">
                                <div className="flex items-center gap-2 text-xs text-gray-500">
                                    <Calendar size={14} />
                                    {report.date}
                                </div>
                                <div className="flex items-center gap-2 text-xs text-gray-500">
                                    <User size={14} />
                                    {report.investigator}
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => handleDownloadPDF(report)}
                                    className="flex-1 py-2 bg-primary/20 border border-primary/40 text-primary text-xs font-black uppercase tracking-widest rounded-lg hover:bg-primary/30 transition-all flex items-center justify-center gap-2"
                                >
                                    <Download size={14} />
                                    Download PDF
                                </button>

                                <button className="p-2 bg-white/5 border border-border rounded-lg text-gray-500 hover:text-white hover:bg-white/10 transition-all">
                                    <Share2 size={16} />
                                </button>
                            </div>

                        </div>
                    </motion.div>
                ))}

            </div>

            {/* Automation Notice */}
            <div className="bg-white/5 rounded-xl border border-dashed border-border p-8 flex flex-col items-center text-center">
                <Clock size={32} className="text-gray-500 mb-4" />
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                    Weekly Automated Digest
                </h4>
                <p className="text-xs text-gray-500 max-w-xs mt-2">
                    Next automated system-wide threat intelligence digest will be generated in 4 days.
                </p>
            </div>

        </div>
    );
};

export default Reports;