const fs = require('fs');
const path = require('path');

const adkDataPath = process.env.ADK_DATASET_PATH || path.join(__dirname, '../../../adk-dataset/mock-adk.json');

exports.queryAdk = async (req, res) => {
    try {
        const { group, artifact } = req.query;

        if (!fs.existsSync(adkDataPath)) {
            return res.status(500).json({ error: 'ADK dataset not found' });
        }

        const rawData = fs.readFileSync(adkDataPath);
        const adkData = JSON.parse(rawData);

        let results = adkData;

        if (group) {
            results = results.filter(item => item.group.includes(group));
        }

        if (artifact) {
            results = results.filter(item => item.artifact.includes(artifact));
        }

        res.json(results);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
