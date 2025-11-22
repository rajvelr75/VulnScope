import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Upload, Search, Activity, Terminal, Cpu } from 'lucide-react';
import clsx from 'clsx';

const NavItem = ({ to, icon: Icon, label }) => {
    const location = useLocation();
    const isActive = location.pathname === to;

    return (
        <Link
            to={to}
            className={clsx(
                'flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200',
                isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
            )}
        >
            <Icon size={18} />
            <span className="font-medium">{label}</span>
        </Link>
    );
};

const Navbar = () => {
    return (
        <nav className="border-b border-slate-800 bg-background/50 backdrop-blur-xl sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                        <Shield className="text-primary" size={24} />
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                        VulnScope AI
                    </span>
                </Link>

                <div className="flex items-center gap-2">
                    <NavItem to="/dashboard" icon={Activity} label="Dashboard" />
                    <NavItem to="/upload" icon={Upload} label="Upload" />
                    <NavItem to="/cve" icon={Search} label="CVE Search" />
                    {/* <NavItem to="/explorer" icon={Terminal} label="Explorer" />
                    <NavItem to="/ai-mock" icon={Cpu} label="AI Mock" /> */}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
