import axios from 'axios';

// Mock data
const dashboardMetrics = {
    totalProfiles: 12543,
    highRiskProfiles: 452,
    suspiciousNetworks: 28,
    blockchainRecords: 8932,
};

const recentActivity = [
    { id: 'TR-8921', profileId: '@shadow_user', riskScore: 88, category: 'High', timestamp: '2024-05-20 14:30', verified: true },
    { id: 'TR-8922', profileId: '@bot_net_01', riskScore: 95, category: 'Critical', timestamp: '2024-05-20 12:45', verified: true },
    { id: 'TR-8923', profileId: '@real_person', riskScore: 12, category: 'Low', timestamp: '2024-05-20 11:15', verified: true },
    { id: 'TR-8924', profileId: '@suspicious_agg', riskScore: 65, category: 'Medium', timestamp: '2024-05-20 09:30', verified: false },
    { id: 'TR-8925', profileId: '@crypto_scam_bot', riskScore: 92, category: 'High', timestamp: '2024-05-20 08:20', verified: true },
];

const blockchainLogs = [
    { profileId: '@shadow_user', riskScore: 88, hash: '0x7f2e...9a1b', blockNumber: 1542301, verified: true, timestamp: '2024-05-20 14:30' },
    { profileId: '@bot_net_01', riskScore: 95, hash: '0x3d1c...4f2e', blockNumber: 1542298, verified: true, timestamp: '2024-05-20 12:45' },
    { profileId: '@real_person', riskScore: 12, hash: '0x9a8b...7c6d', blockNumber: 1542285, verified: true, timestamp: '2024-05-20 11:15' },
    { profileId: '@crypto_scam_bot', riskScore: 92, hash: '0x1e2f...3d4c', blockNumber: 1542250, verified: true, timestamp: '2024-05-20 08:20' },
];

const riskDistribution = [
    { name: 'Low Risk', value: 65, color: '#10B981' },
    { name: 'Medium Risk', value: 20, color: '#F59E0B' },
    { name: 'High Risk', value: 10, color: '#EF4444' },
    { name: 'Critical', value: 5, color: '#7F1D1D' },
];

const weeklyThreatData = [
    { day: 'Mon', threats: 120 },
    { day: 'Tue', threats: 150 },
    { day: 'Wed', threats: 280 },
    { day: 'Thu', threats: 190 },
    { day: 'Fri', threats: 310 },
    { day: 'Sat', threats: 250 },
    { day: 'Sun', threats: 180 },
];

const networkGraphData = {
    nodes: [
        { id: '@bot_master', group: 1, val: 20, risk: 'High' },
        { id: '@node_01', group: 1, val: 10, risk: 'Medium' },
        { id: '@node_02', group: 1, val: 10, risk: 'Medium' },
        { id: '@node_03', group: 1, val: 10, risk: 'Medium' },
        { id: '@node_04', group: 2, val: 10, risk: 'Low' },
        { id: '@node_05', group: 2, val: 10, risk: 'Low' },
        { id: '@bot_01', group: 1, val: 8, risk: 'High' },
        { id: '@bot_02', group: 1, val: 8, risk: 'High' },
    ],
    links: [
        { source: '@bot_master', target: '@node_01' },
        { source: '@bot_master', target: '@node_02' },
        { source: '@bot_master', target: '@node_03' },
        { source: '@node_01', target: '@bot_01' },
        { source: '@node_02', target: '@bot_02' },
        { source: '@node_04', target: '@node_05' },
    ]
};

// Mock API endpoints
export const api = {
    login: async (credentials) => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 800));
        if (credentials.investigatorId === 'ADMIN-001' && credentials.password === 'password') {
            return {
                token: 'mock-jwt-token',
                user: { id: 'ADMIN-001', name: 'John Doe', role: 'Admin' }
            };
        }
        throw new Error('Invalid credentials');
    },

    getDashboardMetrics: async () => {
        await new Promise(resolve => setTimeout(resolve, 500));
        return {
            metrics: dashboardMetrics,
            recentActivity,
            riskDistribution,
            weeklyThreatData
        };
    },

    analyzeProfile: async (profileId, platform) => {
    await new Promise(resolve => setTimeout(resolve, 1200));

    // Deterministic score generator
    const generateScore = (id) => {
        let hash = 0;
        for (let i = 0; i < id.length; i++) {
            hash += id.charCodeAt(i) * (i + 1);
        }
        return hash % 100;
    };

    const score = generateScore(profileId);

    const category =
        score > 80 ? 'Critical' :
        score > 60 ? 'High' :
        score > 30 ? 'Medium' : 'Low';

    const result = {
        profileId,
        platform,
        riskScore: score,
        category,
        behavioralMetrics: {
            accountAge: (score + 20) % 100,
            postingFrequency: (100 - score),
            followerRatio: (score * 2) % 100,
            duplicateContent: (score + 35) % 100,
            keywordSuspicion: (score + 50) % 100,
            networkAssociation: (score + 10) % 100,
        },
        classification:
            score > 70 ? 'High Risk' :
            score > 30 ? 'Suspicious' : 'Authentic',
        blockchainProof: {
            hash: '0x' + (score * 987654321).toString(16).slice(0, 12),
            txId: '0x' + (score * 123456789).toString(16),
            timestamp: new Date().toISOString(),
        }
    };

    // 🔥 STORE analyzed profile in localStorage
    const existing =
        JSON.parse(localStorage.getItem("analyzedProfiles")) || [];

    existing.push(result);

    localStorage.setItem(
        "analyzedProfiles",
        JSON.stringify(existing)
    );

    return result;
},
    getNetworkGraph: async () => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        return networkGraphData;
    },

    getBlockchainLogs: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));

    const analyzed =
        JSON.parse(localStorage.getItem("analyzedProfiles")) || [];

    return analyzed.map(profile => ({
        profileId: profile.profileId,
        riskScore: profile.riskScore,
        hash: profile.blockchainProof.hash,
        blockNumber: Math.floor(Math.random() * 1000000) + 1000000,
        verified: true,
        timestamp: profile.blockchainProof.timestamp
    }));
},

    getRiskAnalytics: async () => {
        await new Promise(resolve => setTimeout(resolve, 500));
        return {
            topHighRisk: recentActivity.filter(a => a.riskScore > 70),
            platformDistribution: [
                { name: 'Twitter', count: 450 },
                { name: 'Instagram', count: 320 },
                { name: 'Facebook', count: 210 },
            ],
            keywordHeatmap: [
                { word: 'Crypto', weight: 95 },
                { word: 'Giveaway', weight: 80 },
                { word: 'Investment', weight: 75 },
                { word: 'Urgent', weight: 60 },
                { word: 'Free', weight: 85 },
            ]
        };
    }
};
