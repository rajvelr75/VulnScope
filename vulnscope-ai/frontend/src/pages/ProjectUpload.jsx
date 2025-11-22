import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Github, AlertCircle, CheckCircle, Search } from 'lucide-react';
import { analyzeGithub } from '../services/api';

const ProjectUpload = () => {
    const [repoUrl, setRepoUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleAnalyze = async (e) => {
        e.preventDefault();
        if (!repoUrl) return;

        setLoading(true);
        setError(null);

        try {
            const response = await analyzeGithub(repoUrl);
            navigate('/dashboard', { state: { result: response.data } });
        } catch (err) {
            console.error(err);
            setError('Failed to analyze repository. Please check the URL and try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto py-12">
            <h1 className="text-3xl font-bold mb-8">Analyze GitHub Repository</h1>

            <div className="card">
                <div className="p-8">
                    <div className="flex justify-center mb-8">
                        <div className="w-20 h-20 bg-surface rounded-full flex items-center justify-center border border-slate-700">
                            <Github className="text-white" size={40} />
                        </div>
                    </div>

                    <form onSubmit={handleAnalyze}>
                        <div className="mb-6">
                            <label htmlFor="repo-url" className="block text-sm font-medium text-slate-400 mb-2">
                                Repository URL
                            </label>
                            <div className="relative">
                                <Github className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                                <input
                                    type="url"
                                    id="repo-url"
                                    value={repoUrl}
                                    onChange={(e) => setRepoUrl(e.target.value)}
                                    placeholder="https://github.com/username/repo"
                                    className="input pl-12"
                                    required
                                />
                            </div>
                            <p className="text-xs text-slate-500 mt-2">
                                Enter a public GitHub repository URL to start the vulnerability scan.
                            </p>
                        </div>

                        {error && (
                            <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2 text-red-400">
                                <AlertCircle size={18} />
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={!repoUrl || loading}
                            className="btn btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                                    Cloning & Analyzing...
                                </>
                            ) : (
                                <>
                                    <Search size={18} />
                                    Scan Repository
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ProjectUpload;
