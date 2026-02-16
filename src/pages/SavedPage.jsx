import { useState } from "react"
import { jobs } from "../data/jobs"
import JobCard from "../components/JobCard"
import JobDetailsModal from "../components/JobDetailsModal"
import { Bookmark, ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "../components/ui/button"

const SavedPage = () => {
    const [selectedJob, setSelectedJob] = useState(null)
    const [savedJobs, setSavedJobs] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("savedJobs") || "[]")
        } catch (e) {
            console.error("Error loading saved jobs", e)
            return []
        }
    })

    // Derive valid jobs directly from props/state instead of useEffect
    const validJobs = jobs.filter(job => savedJobs.includes(job.id))

    const handleToggleSave = (jobId) => {
        const newSaved = savedJobs.filter(id => id !== jobId)
        setSavedJobs(newSaved)
        localStorage.setItem("savedJobs", JSON.stringify(newSaved))
    }

    if (validJobs.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
                <div className="h-20 w-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-2 shadow-sm">
                    <Bookmark className="h-10 w-10 fill-current" />
                </div>
                <div className="max-w-md space-y-2">
                    <h2 className="text-2xl font-bold text-gray-900">No saved jobs yet</h2>
                    <p className="text-gray-500">
                        Keep track of roles you're interested in. Save them here to view or apply later.
                    </p>
                </div>
                <Link to="/dashboard">
                    <Button className="gap-2">
                        Browse Jobs <ArrowRight className="w-4 h-4" />
                    </Button>
                </Link>
            </div>
        )
    }

    return (
        <div className="space-y-6 container mx-auto px-4 py-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Saved Jobs</h1>
                <p className="text-gray-500 mt-1">You have {validJobs.length} saved opportunities.</p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {validJobs.map(job => (
                    <JobCard
                        key={job.id}
                        job={job}
                        onView={setSelectedJob}
                        onToggleSave={handleToggleSave}
                        isSaved={true}
                        matchScore={null} // Saved page might not have prefs loaded easily, or we can load them. For now null.
                        onStatusChange={() => { }} // No specific action needed on change here yet
                    />
                ))}
            </div>

            {selectedJob && (
                <JobDetailsModal
                    job={selectedJob}
                    onClose={() => setSelectedJob(null)}
                />
            )}
        </div>
    )
}

export default SavedPage
