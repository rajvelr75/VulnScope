import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AlertTriangle, Check, ShieldAlert, Terminal } from 'lucide-react';
import { suggestFix } from '../services/api';

const Dashboard = () => {
    const location = useLocation();
    const [result, setResult] = useState(location.state?.result || null);
    const [selectedFinding, setSelectedFinding] = useState(null);
    const [fixSuggestion, setFixSuggestion] = useState(null);
    const [loadingFix, setLoadingFix] = useState(false);

    useEffect(() => {
        if (result && result.findings && result.findings.length > 0) {
            setSelectedFinding(result.findings[0]);
        }
    }, [result]);

    const handleGetFix = async () => {
        if (!selectedFinding) return;

        setLoadingFix(true);
        try {
            const response = await suggestFix({
                code: "Code snippet placeholder",
                vulnerability: selectedFinding.description
            });
            setFixSuggestion(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoadingFix(false);
        }
    };

    if (!result) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold mb-4">No Analysis Results</h2>
                <p className="text-slate-400">Upload a project to see analysis results here.</p>
            </div>
        );
    }

    return (
        <div className="py-8">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Analysis Dashboard</h1>
                <div className="flex items-center gap-4">
                    <div className="px-4 py-2 bg-surface rounded-lg border border-slate-700">
                        <span className="text-slate-400 text-sm mr-2">Risk Score</span>
                        <span className={`font-bold ${result.riskScore > 50 ? 'text-red-400' : 'text-green-400'}`}>
                            {result.riskScore}/100
                        </span>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Findings List */}
                <div className="lg:col-span-1 space-y-4">
                    <h2 className="text-xl font-semibold mb-4">Findings ({result.findings.length})</h2>
                    <div className="space-y-3">
                        {result.findings.map((finding, idx) => (
                            <div
                                key={idx}
                                onClick={() => { setSelectedFinding(finding); setFixSuggestion(null); }}
                                className={`p-4 rounded-lg border cursor-pointer transition-all ${selectedFinding === finding
                                    ? 'bg-primary/10 border-primary'
                                    : 'bg-surface border-slate-700 hover:border-slate-600'
                                    }`}
                            >
                                <div className="flex items-start justify-between mb-2">
                                    <span className={`text-xs font-bold px-2 py-1 rounded ${finding.severity === 'CRITICAL' ? 'bg-red-500/20 text-red-400' :
                                        finding.severity === 'HIGH' ? 'bg-orange-500/20 text-orange-400' :
                                            'bg-blue-500/20 text-blue-400'
                                        }`}>
                                        {finding.severity}
                                    </span>
                                    <span className="text-slate-500 text-xs">{finding.vulnId}</span>
                                </div>
                                <p className="text-sm font-medium line-clamp-2">{finding.description}</p>
                                <p className="text-xs text-slate-400 mt-2 truncate">{finding.file}:{finding.line}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Detail View */}
                <div className="lg:col-span-2">
                    {selectedFinding ? (
                        <div className="card h-full">
                            <div className="flex items-center gap-3 mb-6">
                                <ShieldAlert className="text-red-400" size={24} />
                                <h2 className="text-xl font-bold">Vulnerability Details</h2>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-sm font-medium text-slate-400 mb-1">Description</h3>
                                    <p className="text-lg">{selectedFinding.description}</p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 bg-background rounded-lg border border-slate-700">
                                        <h4 className="text-xs font-medium text-slate-400 mb-1">Location</h4>
                                        <p className="font-mono text-sm">{selectedFinding.file}:{selectedFinding.line}</p>
                                    </div>
                                    <div className="p-4 bg-background rounded-lg border border-slate-700">
                                        <h4 className="text-xs font-medium text-slate-400 mb-1">Type</h4>
                                        <p className="font-mono text-sm">{selectedFinding.vulnId}</p>
                                    </div>
                                </div>

                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className="text-sm font-medium text-slate-400">AI Remediation</h3>
                                        {!fixSuggestion && (
                                            <button
                                                onClick={handleGetFix}
                                                disabled={loadingFix}
                                                className="text-xs btn btn-primary py-1 px-3 flex items-center gap-2"
                                            >
                                                {loadingFix ? 'Generating...' : 'Generate Fix'}
                                            </button>
                                        )}
                                    </div>

                                    {fixSuggestion ? (
                                        <div className="bg-background rounded-lg border border-slate-700 p-4">
                                            <div className="flex items-start gap-3">
                                                <div className="p-2 bg-green-500/10 rounded-lg">
                                                    <Check className="text-green-400" size={16} />
                                                </div>
                                                <div>
                                                    <h4 className="font-medium mb-2 text-green-400">Suggestion</h4>
                                                    <p className="text-sm text-slate-300 leading-relaxed">
                                                        {fixSuggestion.suggestion}
                                                    </p>
                                                    <p className="text-xs text-slate-500 mt-2 italic">
                                                        {fixSuggestion.details}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="bg-background/50 rounded-lg border border-slate-800 p-8 text-center">
                                            <Terminal className="mx-auto text-slate-600 mb-3" size={32} />
                                            <p className="text-slate-500 text-sm">
                                                Click "Generate Fix" to get AI-powered remediation suggestions.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="card h-full flex items-center justify-center text-slate-500">
                            Select a finding to view details
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
