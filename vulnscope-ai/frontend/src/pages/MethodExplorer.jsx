import React, { useState, useEffect } from 'react';
import { queryAdk } from '../services/api';
import { Package, Search } from 'lucide-react';

const MethodExplorer = () => {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [filters, setFilters] = useState({ group: '', artifact: '' });

    const fetchResults = async () => {
        setLoading(true);
        try {
            const response = await queryAdk(filters);
            setResults(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchResults();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchResults();
    };

    return (
        <div className="py-12">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Method Explorer</h1>
            </div>

            <div className="card mb-8">
                <form onSubmit={handleSearch} className="grid md:grid-cols-3 gap-4">
                    <input
                        type="text"
                        placeholder="Group ID (e.g. org.apache)"
                        className="input"
                        value={filters.group}
                        onChange={e => setFilters({ ...filters, group: e.target.value })}
                    />
                    <input
                        type="text"
                        placeholder="Artifact ID (e.g. log4j)"
                        className="input"
                        value={filters.artifact}
                        onChange={e => setFilters({ ...filters, artifact: e.target.value })}
                    />
                    <button type="submit" className="btn btn-primary flex items-center justify-center gap-2">
                        <Search size={18} /> Filter
                    </button>
                </form>
            </div>

            <div className="grid gap-4">
                {loading ? (
                    <div className="text-center py-10 text-slate-400">Loading...</div>
                ) : results.length > 0 ? (
                    results.map((item, idx) => (
                        <div key={idx} className="card hover:border-primary/30 transition-colors">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-surface rounded-lg border border-slate-700">
                                    <Package className="text-primary" size={24} />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-lg font-bold text-white">{item.artifact}</h3>
                                        <span className="text-sm text-slate-400">{item.group}</span>
                                    </div>

                                    <div className="grid md:grid-cols-3 gap-4 mt-4">
                                        <div className="p-3 bg-background rounded border border-slate-800">
                                            <span className="text-xs text-slate-500 block mb-1">Latest Version</span>
                                            <span className="font-mono text-sm">{item.latest_version}</span>
                                        </div>
                                        <div className="p-3 bg-red-500/5 rounded border border-red-500/10">
                                            <span className="text-xs text-red-400 block mb-1">Vulnerable Range</span>
                                            <span className="font-mono text-sm text-red-300">{item.vulnerable_version_ranges.join(', ')}</span>
                                        </div>
                                        <div className="p-3 bg-green-500/5 rounded border border-green-500/10">
                                            <span className="text-xs text-green-400 block mb-1">Recommended Fix</span>
                                            <span className="font-mono text-sm text-green-300">{item.fix_recommendation}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-10 text-slate-400">No results found</div>
                )}
            </div>
        </div>
    );
};

export default MethodExplorer;
