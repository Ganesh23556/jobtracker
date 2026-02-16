import { useState } from "react"
import { Mail, Copy, Sparkles, ExternalLink } from "lucide-react"
import { Button } from "../components/ui/button"
import { jobs } from "../data/jobs"
import { calculateMatchScore, getScoreColor } from "../lib/scoring"
import { Link } from "react-router-dom"
import { cn } from "../lib/utils"

const DigestPage = () => {
    const [preferences] = useState(() => {
        try {
            const prefs = localStorage.getItem("jobTrackerPreferences")
            return prefs ? JSON.parse(prefs) : null
        } catch {
            return null
        }
    })

    const [digest, setDigest] = useState(() => {
        try {
            const today = new Date().toISOString().split('T')[0]
            const saved = localStorage.getItem(`jobTrackerDigest_${today}`)
            return saved ? JSON.parse(saved) : null
        } catch {
            return null
        }
    })

    // Removed initial useEffect as state is now lazy loaded

    const generateDigest = () => {
        if (!preferences) return

        const today = new Date().toISOString().split('T')[0]

        // 1. Calculate scores for all jobs
        const scoredJobs = jobs.map(job => ({
            ...job,
            matchScore: calculateMatchScore(job, preferences)
        }))

        // 2. Filter and Sort
        // Top 10 jobs sorted by matchScore (desc) then postedDaysAgo (asc - freshness)
        const topJobs = scoredJobs
            .filter(job => job.matchScore > 0)
            .sort((a, b) => {
                if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore
                return a.postedDaysAgo - b.postedDaysAgo
            })
            .slice(0, 10)

        setDigest(topJobs)
        localStorage.setItem(`jobTrackerDigest_${today}`, JSON.stringify(topJobs))
    }

    const handleCopy = () => {
        if (!digest) return

        const text = digest.map(job =>
            `* ${job.title} at ${job.company}\n  Score: ${job.matchScore}% | ${job.location} | ${job.salaryRange}\n  Link: ${job.applyUrl}\n`
        ).join("\n")

        const header = `Today's Top 10 Jobs (${new Date().toLocaleDateString()}):\n\n`
        navigator.clipboard.writeText(header + text)
        alert("Digest copied to clipboard!")
    }

    const handleEmail = () => {
        if (!digest) return

        const text = digest.map(job =>
            `${job.title} at ${job.company}%0D%0AScore: ${job.matchScore}% | ${job.location}%0D%0ALink: ${job.applyUrl}%0D%0A`
        ).join("%0D%0A")

        const subject = "My 9AM Job Digest";
        const body = `Here are my top 10 job matches for today:%0D%0A%0D%0A${text}`;

        window.location.href = `mailto:?subject=${subject}&body=${body}`;
    }

    // Loading check removed

    if (!preferences) {
        return (
            <div className="flex flex-col items-center justify-center py-24 text-center space-y-4">
                <div className="h-12 w-12 bg-gray-100 text-gray-500 rounded-full flex items-center justify-center mb-2">
                    <Mail className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-serif font-semibold text-brand-900">Personalized Digest</h2>
                <p className="text-brand-500 max-w-sm mx-auto">
                    Set your preferences to receive a daily curated list of top job matches.
                </p>
                <Link to="/settings">
                    <Button>Configure Preferences</Button>
                </Link>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-3xl">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-serif font-bold text-gray-900">Daily Digest</h1>
                    <p className="text-gray-500 text-sm">Automated 9AM Report (Simulated)</p>
                </div>
                {digest && (
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={handleCopy} className="gap-2">
                            <Copy className="w-4 h-4" /> Copy
                        </Button>
                        <Button variant="outline" size="sm" onClick={handleEmail} className="gap-2">
                            <Mail className="w-4 h-4" /> Email Draft
                        </Button>
                    </div>
                )}
            </div>

            {!digest ? (
                <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
                    <div className="max-w-md mx-auto space-y-4">
                        <Sparkles className="w-10 h-10 text-yellow-500 mx-auto" />
                        <h3 className="text-lg font-medium text-gray-900">Ready to generate today's report?</h3>
                        <p className="text-gray-500">
                            We will scan all available jobs against your preferences to find the top 10 matches for you.
                        </p>
                        <Button onClick={generateDigest} size="lg" className="bg-brand-900 hover:bg-brand-800 text-white">
                            Generate Today's 9AM Digest (Simulated)
                        </Button>
                        <p className="text-xs text-gray-400 mt-2">
                            * Demo Mode: Triggers manually instead of scheduled cron job.
                        </p>
                    </div>
                </div>
            ) : digest.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
                    <h3 className="text-xl font-semibold text-gray-900">No matching roles today</h3>
                    <p className="text-gray-500 mt-2">Check back tomorrow or adjust your preferences settings.</p>
                </div>
            ) : (
                <div className="space-y-6">
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 shadow-sm">
                        {/* Email UI Container */}
                        <div className="bg-white max-w-xl mx-auto border border-gray-100 rounded-lg overflow-hidden shadow-sm">
                            <div className="bg-blue-600 p-6 text-white text-center">
                                <h2 className="text-xl font-bold tracking-wide">TOP 10 JOBS FOR YOU</h2>
                                <p className="text-blue-100 text-sm mt-1 uppercase tracking-wider">9AM Digest • {new Date().toLocaleDateString()}</p>
                            </div>

                            <div className="divide-y divide-gray-100">
                                {digest.map((job, index) => (
                                    <div key={job.id} className="p-5 hover:bg-gray-50 transition-colors">
                                        <div className="flex justify-between items-start gap-4">
                                            <div>
                                                <h4 className="font-bold text-gray-800 text-lg leading-tight">
                                                    {index + 1}. {job.title}
                                                </h4>
                                                <p className="text-gray-600 font-medium text-sm mt-1">{job.company}</p>
                                                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500 mt-2">
                                                    <span>{job.location}</span>
                                                    <span>•</span>
                                                    <span>{job.experience}</span>
                                                    <span>•</span>
                                                    <span className="font-semibold text-gray-700">{job.salaryRange}</span>
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-end gap-2 flex-shrink-0">
                                                <span className={cn("text-xs font-bold px-2 py-0.5 rounded border whitespace-nowrap", getScoreColor(job.matchScore))}>
                                                    {job.matchScore}% Match
                                                </span>
                                                <a
                                                    href={job.applyUrl}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="text-xs text-blue-600 font-semibold hover:underline flex items-center gap-1"
                                                >
                                                    Apply <ExternalLink className="w-3 h-3" />
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="bg-gray-50 p-4 text-center text-xs text-gray-400 border-t border-gray-100">
                                This digest was generated based on your preferences.
                            </div>
                        </div>
                    </div>

                    {/* Recent Status Updates Section */}
                    <RecentUpdates />
                </div>
            )}
        </div>
    )
}

const RecentUpdates = () => {
    const [updates] = useState(() => {
        try {
            const history = JSON.parse(localStorage.getItem("jobTrackerStatusHistory") || "[]")
            return history.slice(0, 5)
        } catch (e) {
            console.error("Error loading status history", e)
            return []
        }
    })

    if (updates.length === 0) return null

    return (
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm max-w-3xl mx-auto">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-yellow-500" /> Recent Activity
            </h3>
            <div className="space-y-3">
                {updates.map(update => (
                    <div key={update.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                        <div>
                            <p className="font-medium text-gray-800">{update.jobTitle}</p>
                            <p className="text-xs text-gray-500">{update.company}</p>
                        </div>
                        <div className="text-right">
                            <span className={cn("text-xs font-bold px-2 py-1 rounded border",
                                update.status === "Applied" ? "bg-blue-100 text-blue-700 border-blue-200" :
                                    update.status === "Rejected" ? "bg-red-100 text-red-700 border-red-200" :
                                        update.status === "Selected" ? "bg-green-100 text-green-700 border-green-200" :
                                            "bg-gray-100 text-gray-600 border-gray-200"
                            )}>
                                {update.status}
                            </span>
                            <p className="text-[10px] text-gray-400 mt-1">
                                {new Date(update.date).toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default DigestPage
