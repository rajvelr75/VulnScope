import React, { useState } from 'react';
import { Search, AlertCircle } from 'lucide-react';
import { getCve } from '../services/api';

const CveSearch = () => {
    const [cveId, setCveId] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!cveId) return;

        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await getCve(cveId);
            setResult(response.data);
        } catch (err) {
            setError('CVE not found or error fetching data');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto py-12">
            <h1 className="text-3xl font-bold mb-8">CVE Search</h1>

            <form onSubmit={handleSearch} className="mb-10">
                <div className="flex gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            value={cveId}
                            onChange={(e) => setCveId(e.target.value)}
                            placeholder="Enter CVE ID (e.g., CVE-2021-44228)"
                            className="input pl-12"
                        />
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Searching...' : 'Search'}
                    </button>
                </div>
            </form>

            {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 flex items-center gap-2">
                    <AlertCircle size={20} />
                    {error}
                </div>
            )}

            {result && (
                <div className="card animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-primary">{result.cveId}</h2>
                        <span className="px-3 py-1 bg-surface border border-slate-600 rounded-full text-sm">
                            {new Date(result.details.publishedDate).toLocaleDateString()}
                        </span>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-sm font-medium text-slate-400 mb-2">Description</h3>
                            <p className="text-lg leading-relaxed">{result.details.description}</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="p-4 bg-background rounded-lg border border-slate-700">
                                <h3 className="text-sm font-medium text-slate-400 mb-2">Severity</h3>
                                <span className={`text-lg font-bold ${result.details.severity === 'HIGH' || result.details.severity === 'CRITICAL'
                                        ? 'text-red-400'
                                        : 'text-yellow-400'
                                    }`}>
                                    {result.details.severity}
                                </span>
                            </div>

                            <div className="p-4 bg-background rounded-lg border border-slate-700">
                                <h3 className="text-sm font-medium text-slate-400 mb-2">Affected Products</h3>
                                <div className="flex flex-wrap gap-2">
                                    {result.details.affectedProducts.map((prod, idx) => (
                                        <span key={idx} className="px-2 py-1 bg-surface rounded text-sm border border-slate-600">
                                            {prod}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CveSearch;
