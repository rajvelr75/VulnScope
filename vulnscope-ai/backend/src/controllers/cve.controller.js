const { CveCache } = require('../models');

exports.getCveById = async (req, res) => {
    try {
        const { id } = req.params;

        // Check cache first
        let cve = await CveCache.findOne({ cveId: id });

        if (cve) {
            return res.json(cve);
        }

        // Mock response if not in cache (in real app, fetch from NVD)
        const mockCve = {
            cveId: id,
            details: {
                description: `Mock description for ${id}`,
                severity: 'HIGH',
                publishedDate: new Date().toISOString(),
                affectedProducts: ['Product A', 'Product B']
            }
        };

        // Save to cache
        cve = new CveCache(mockCve);
        await cve.save();

        res.json(cve);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
