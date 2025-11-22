import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Zap, Lock } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description }) => (
    <div className="card hover:border-primary/50 transition-colors group">
        <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
            <Icon className="text-primary" size={24} />
        </div>
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </div>
);

const Home = () => {
    return (
        <div className="py-20">
            <div className="text-center max-w-3xl mx-auto mb-20">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    Next-Gen Security Analysis
                </div>

                <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                    Secure Your Code with <br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary">
                        AI-Powered Precision
                    </span>
                </h1>

                <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
                    Automated vulnerable method discovery, GAV extraction, and intelligent fix suggestions for modern software projects.
                </p>

                <div className="flex items-center justify-center gap-4">
                    <Link to="/upload" className="btn btn-primary flex items-center gap-2">
                        Start Analysis <ArrowRight size={18} />
                    </Link>
                    <Link to="/cve" className="btn btn-secondary">
                        Search CVEs
                    </Link>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <FeatureCard
                    icon={Shield}
                    title="Vulnerability Detection"
                    description="Advanced AST analysis to identify security flaws in Java, Python, and JavaScript codebases."
                />
                <FeatureCard
                    icon={Zap}
                    title="Instant Fixes"
                    description="AI-driven remediation suggestions to patch vulnerabilities before they can be exploited."
                />
                <FeatureCard
                    icon={Lock}
                    title="GAV Extraction"
                    description="Automated extraction of Group-Artifact-Version coordinates for dependency management."
                />
            </div>
        </div>
    );
};

export default Home;
