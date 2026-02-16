/**
 * Calculate match score between a job and user preferences.
 * 
 * Rules:
 * - +25: roleKeyword in title (case-insensitive, partial match)
 * - +15: roleKeyword in description (case-insensitive)
 * - +15: location match (exact or "Remote" in preferredLocations)
 * - +10: mode match (exact)
 * - +10: experience match (exact)
 * - +15: skill overlap (any skill match)
 * - +5: posted <= 2 days
 * - +5: source is LinkedIn
 * 
 * Cap at 100.
 */
export const calculateMatchScore = (job, preferences) => {
    if (!preferences) return 0;

    let score = 0;
    const {
        roleKeywords = [],
        preferredLocations = [],
        preferredMode = [],
        experienceLevel = "",
        skills = []
    } = preferences;

    // 1. Role Keyword in Title (+25)
    const titleMatch = roleKeywords.some(keyword =>
        job.title.toLowerCase().includes(keyword.toLowerCase().trim())
    );
    if (titleMatch) score += 25;

    // 2. Role Keyword in Description (+15)
    // Avoid double counting if title matched? Spec says "if any...". 
    // Usually distinct rules sum up. We will sum them up.
    const descMatch = roleKeywords.some(keyword =>
        job.description.toLowerCase().includes(keyword.toLowerCase().trim())
    );
    if (descMatch) score += 15;

    // 3. Location Match (+15)
    // Check if job location is in preferred locations
    // Handle partials e.g. "Bangalore" matches "Bangalore, India"
    const locMatch = preferredLocations.some(prefLoc =>
        job.location.toLowerCase().includes(prefLoc.toLowerCase()) ||
        (prefLoc === "Remote" && job.mode === "Remote")
    );
    if (locMatch) score += 15;

    // 4. Mode Match (+10)
    if (preferredMode.includes(job.mode)) score += 10;

    // 5. Experience Match (+10)
    // Strict match logic or simplified logic? Spec says "matches experienceLevel".
    // We will do exact string match for now as per data structure.
    if (experienceLevel === job.experience) score += 10;

    // 6. Skill Overlap (+15)
    const jobSkillsLower = job.skills.map(s => s.toLowerCase());
    const prefSkillsLower = skills.map(s => s.toLowerCase().trim());
    const hasSkillOverlap = prefSkillsLower.some(skill =>
        jobSkillsLower.includes(skill)
    );
    if (hasSkillOverlap) score += 15;

    // 7. Freshness (+5)
    if (job.postedDaysAgo <= 2) score += 5;

    // 8. Source (+5)
    if (job.source === "LinkedIn") score += 5;

    return Math.min(score, 100);
};

export const getScoreColor = (score) => {
    if (score >= 80) return "bg-green-100 text-green-700 border-green-200";
    if (score >= 60) return "bg-amber-100 text-amber-700 border-amber-200";
    if (score >= 40) return "bg-gray-100 text-gray-700 border-gray-200"; // Neutral
    return "bg-gray-50 text-gray-400 border-gray-100"; // Low
};
