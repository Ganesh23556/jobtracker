import { useState, useMemo, useEffect } from "react"
import { jobs } from "../data/jobs"
import JobCard from "../components/JobCard"
import JobDetailsModal from "../components/JobDetailsModal"
import FilterBar from "../components/FilterBar"
import { calculateMatchScore } from "../lib/scoring"
import { AlertCircle } from "lucide-react"

const DashboardPage = () => {
    const [selectedJob, setSelectedJob] = useState(null)
    // Saved jobs state
    const [savedJobs, setSavedJobs] = useState(() => {
        try {
            const saved = localStorage.getItem("savedJobs")
            return saved ? JSON.parse(saved) : []
        } catch (e) {
            console.error("Failed to parse saved jobs", e);
            return [];
        }
    })

    const [preferences, setPreferences] = useState(null)

    // Load preferences on mount
    useEffect(() => {
        const prefs = localStorage.getItem("jobTrackerPreferences")
        if (prefs) {
            setPreferences(JSON.parse(prefs))
        }
    }, [])

    const [filters, setFilters] = useState({
        keyword: "",
        location: "",
        mode: "",
        experience: "",
        sortBy: "latest",
        showMatchesOnly: false
    })

    // Persist saved jobs
    useEffect(() => {
        localStorage.setItem("savedJobs", JSON.stringify(savedJobs))
    }, [savedJobs])

    const handleToggleSave = (jobId) => {
        setSavedJobs(prev => {
            if (prev.includes(jobId)) {
                return prev.filter(id => id !== jobId)
            } else {
                return [...prev, jobId]
            }
        })
    }

    const handleResetFilters = () => {
        setFilters({
            keyword: "",
            location: "",
            mode: "",
            experience: "",
            sortBy: "latest",
            showMatchesOnly: false
        });
    };

    const jobsWithScores = useMemo(() => {
        return jobs.map(job => ({
            ...job,
            matchScore: calculateMatchScore(job, preferences)
        }));
    }, [preferences]);

    // Load status map
    const [jobStatuses, setJobStatuses] = useState(() => {
        try {
            const statuses = JSON.parse(localStorage.getItem("jobTrackerStatus") || "{}")
            return statuses
        } catch (e) {
            console.error("Error loading statuses", e)
            return {}
        }
    })

    // Callback to refresh status map when changed in child
    const handleStatusChange = () => {
        try {
            const statuses = JSON.parse(localStorage.getItem("jobTrackerStatus") || "{}")
            setJobStatuses(statuses)
        } catch (e) {
            console.error("Error refreshing statuses", e)
        }
    }

    const filteredJobs = useMemo(() => {
        return jobsWithScores.filter(job => {
            const matchesKeyword = !filters.keyword ||
                job.title.toLowerCase().includes(filters.keyword.toLowerCase()) ||
                job.company.toLowerCase().includes(filters.keyword.toLowerCase());

            const matchesLocation = !filters.location || job.location.includes(filters.location);
            const matchesMode = !filters.mode || job.mode === filters.mode;
            const matchesExp = !filters.experience || job.experience === filters.experience;

            // Match Score Filter
            const matchesScore = !filters.showMatchesOnly ||
                (preferences && job.matchScore >= preferences.minMatchScore);

            // Status Filter
            const jobStatus = jobStatuses[job.id] || "Not Applied";
            const matchesStatus = !filters.status || jobStatus === filters.status;

            return matchesKeyword && matchesLocation && matchesMode && matchesExp && matchesScore && matchesStatus;
        }).sort((a, b) => {
            // ... existing sort logic ...
            if (filters.sortBy === "latest") return a.postedDaysAgo - b.postedDaysAgo;
            if (filters.sortBy === "matchScore") return b.matchScore - a.matchScore;

            if (filters.sortBy === "salary") {
                const getSalary = (str) => {
                    const match = str.match(/\d+/);
                    return match ? parseInt(match[0]) : 0;
                }
                return getSalary(b.salaryRange) - getSalary(a.salaryRange);
            }

            return 0;
        })
    }, [filters, jobsWithScores, preferences, jobStatuses])

    return (
        <div className="space-y-6 container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Find Your Dream Job</h1>
                    <p className="text-gray-500 mt-1">Browse {filteredJobs.length} opportunities matching your skills.</p>
                </div>
            </div>

            {!preferences && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3 mb-6">
                    <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                        <h4 className="font-semibold text-blue-900">Set your preferences</h4>
                        <p className="text-sm text-blue-700 mt-1">
                            Configure your job criteria in Settings to activate intelligent match scoring.
                        </p>
                    </div>
                </div>
            )}

            <FilterBar
                filters={filters}
                setFilters={setFilters}
                onReset={handleResetFilters}
                hasPreferences={!!preferences}
            />

            {filteredJobs.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-xl border border-gray-100 shadow-sm">
                    <h3 className="text-xl font-semibold text-gray-900">No jobs match your criteria</h3>
                    <p className="text-gray-500 mt-2">Try adjusting your filters or lowering your match threshold.</p>
                    <button
                        onClick={handleResetFilters}
                        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    >
                        Clear Filters
                    </button>
                </div>
            ) : (
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {filteredJobs.map(job => (
                        <JobCard
                            key={job.id}
                            job={job}
                            onView={setSelectedJob}
                            onToggleSave={handleToggleSave}
                            isSaved={savedJobs.includes(job.id)}
                            matchScore={preferences ? job.matchScore : null}
                            onStatusChange={handleStatusChange}
                        />
                    ))}
                </div>
            )}

            {selectedJob && (
                <JobDetailsModal
                    job={selectedJob}
                    onClose={() => setSelectedJob(null)}
                />
            )}
        </div>
    )
}

export default DashboardPage
