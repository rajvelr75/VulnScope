exports.calculateRiskScore = async (req, res) => {
    try {
        const { findings } = req.body;

        if (!findings || !Array.isArray(findings)) {
            return res.status(400).json({ error: 'Findings array is required' });
        }

        let totalScore = 0;

        findings.forEach(finding => {
            if (finding.severity === 'CRITICAL') totalScore += 10;
            else if (finding.severity === 'HIGH') totalScore += 7;
            else if (finding.severity === 'MEDIUM') totalScore += 4;
            else if (finding.severity === 'LOW') totalScore += 1;
        });

        // Normalize or cap score
        const riskScore = Math.min(100, totalScore);

        res.json({ riskScore, level: riskScore > 50 ? 'HIGH' : 'LOW' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
