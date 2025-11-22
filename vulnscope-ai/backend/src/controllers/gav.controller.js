exports.extractGav = async (req, res) => {
    try {
        const { fileContent, fileName } = req.body;

        // Simple regex based extraction for demo purposes
        // In production, use proper parsers (Maven, Gradle, etc.)

        let gav = {
            group: null,
            artifact: null,
            version: null
        };

        if (fileName.endsWith('pom.xml')) {
            const groupMatch = fileContent.match(/<groupId>(.*?)<\/groupId>/);
            const artifactMatch = fileContent.match(/<artifactId>(.*?)<\/artifactId>/);
            const versionMatch = fileContent.match(/<version>(.*?)<\/version>/);

            if (groupMatch) gav.group = groupMatch[1];
            if (artifactMatch) gav.artifact = artifactMatch[1];
            if (versionMatch) gav.version = versionMatch[1];
        } else if (fileName.endsWith('build.gradle')) {
            // Simple gradle regex
            const groupMatch = fileContent.match(/group\s*=\s*['"](.*?)['"]/);
            const versionMatch = fileContent.match(/version\s*=\s*['"](.*?)['"]/);

            if (groupMatch) gav.group = groupMatch[1];
            if (versionMatch) gav.version = versionMatch[1];
            // Artifact often inferred from folder name in Gradle, but let's try to find it
        }

        res.json(gav);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
