const mongoose = require('mongoose');

const CveCacheSchema = new mongoose.Schema({
    cveId: { type: String, required: true, unique: true },
    details: { type: Object },
    lastUpdated: { type: Date, default: Date.now }
});

const ProjectSchema = new mongoose.Schema({
    name: { type: String, required: true },
    uploadDate: { type: Date, default: Date.now },
    files: [{ type: String }], // Paths to files
    status: { type: String, enum: ['uploaded', 'analyzing', 'completed'], default: 'uploaded' }
});

const ScanSchema = new mongoose.Schema({
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Projects' },
    date: { type: Date, default: Date.now },
    findings: [{
        file: String,
        line: Number,
        vulnId: String,
        severity: String,
        description: String
    }],
    riskScore: Number
});

const GavMetadataSchema = new mongoose.Schema({
    group: String,
    artifact: String,
    version: String,
    sourceFile: String
});

const AdkCacheSchema = new mongoose.Schema({
    query: String,
    results: Object,
    cachedAt: { type: Date, default: Date.now }
});

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    passwordHash: String
});

module.exports = {
    CveCache: mongoose.model('CveCache', CveCacheSchema),
    Projects: mongoose.model('Projects', ProjectSchema),
    Scans: mongoose.model('Scans', ScanSchema),
    GavMetadata: mongoose.model('GavMetadata', GavMetadataSchema),
    AdkCache: mongoose.model('AdkCache', AdkCacheSchema),
    Users: mongoose.model('Users', UserSchema)
};
