import React from 'react';
import { Cpu, MessageSquare } from 'lucide-react';

const AiMock = () => {
    return (
        <div className="py-12 max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent mb-6 shadow-lg shadow-primary/25">
                    <Cpu className="text-white" size={32} />
                </div>
                <h1 className="text-4xl font-bold mb-4">AI Capabilities</h1>
                <p className="text-slate-400 text-lg">
                    VulnScope AI leverages advanced Large Language Models to understand code context and suggest intelligent fixes.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="card relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16 transition-all group-hover:bg-primary/20"></div>

                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <MessageSquare size={20} className="text-primary" />
                        Contextual Analysis
                    </h3>
                    <p className="text-slate-400 mb-6">
                        Unlike traditional static analysis tools, our AI understands the intent of the code, reducing false positives and providing more relevant findings.
                    </p>

                    <div className="bg-background p-4 rounded-lg border border-slate-800 font-mono text-xs text-slate-300">
                        <div className="text-slate-500 mb-2">// AI Reasoning Example</div>
                        <div className="text-green-400">"The variable 'userInput' is used directly in a SQL query without sanitization. Although it's inside a private method, the method is called from a public endpoint."</div>
                    </div>
                </div>

                <div className="card relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl -mr-16 -mt-16 transition-all group-hover:bg-secondary/20"></div>

                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <Cpu size={20} className="text-secondary" />
                        Automated Remediation
                    </h3>
                    <p className="text-slate-400 mb-6">
                        Get production-ready code patches generated automatically. The AI suggests secure alternatives and refactoring strategies.
                    </p>

                    <div className="bg-background p-4 rounded-lg border border-slate-800 font-mono text-xs">
                        <div className="text-red-400 mb-1">- String query = "SELECT * FROM users..." + input;</div>
                        <div className="text-green-400">+ String query = "SELECT * FROM users WHERE name = ?";</div>
                        <div className="text-green-400">+ PreparedStatement stmt = conn.prepareStatement(query);</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AiMock;
