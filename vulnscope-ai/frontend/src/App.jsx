import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import ProjectUpload from './pages/ProjectUpload';
import CveSearch from './pages/CveSearch';
import MethodExplorer from './pages/MethodExplorer';
import AiMock from './pages/AiMock';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="upload" element={<ProjectUpload />} />
                <Route path="cve" element={<CveSearch />} />
                <Route path="explorer" element={<MethodExplorer />} />
                <Route path="ai-mock" element={<AiMock />} />
            </Route>
        </Routes>
    );
}

export default App;
