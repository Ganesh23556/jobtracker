import { X, ExternalLink } from "lucide-react"
import { Button } from "./ui/button"

const JobDetailsModal = ({ job, onClose }) => {
    if (!job) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-auto flex flex-col">
                <div className="p-6 border-b border-brand-100 flex items-center justify-between sticky top-0 bg-white z-10">
                    <div>
                        <h2 className="text-2xl font-serif font-bold text-brand-900">{job.title}</h2>
                        <p className="text-brand-500 font-medium">{job.company}</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-brand-50 rounded-full transition-colors">
                        <X className="h-6 w-6 text-brand-400" />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="text-brand-400 mb-1">Location</p>
                            <p className="font-medium text-brand-800">{job.location} ({job.mode})</p>
                        </div>
                        <div>
                            <p className="text-brand-400 mb-1">Salary</p>
                            <p className="font-medium text-brand-800">{job.salaryRange}</p>
                        </div>
                        <div>
                            <p className="text-brand-400 mb-1">Experience</p>
                            <p className="font-medium text-brand-800">{job.experience}</p>
                        </div>
                        <div>
                            <p className="text-brand-400 mb-1">Posted</p>
                            <p className="font-medium text-brand-800">{job.postedDaysAgo === 0 ? "Today" : `${job.postedDaysAgo} days ago`}</p>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-serif font-semibold text-lg mb-2">Description</h3>
                        <p className="text-brand-600 leading-relaxed whitespace-pre-line">{job.description}</p>
                    </div>

                    <div>
                        <h3 className="font-serif font-semibold text-lg mb-2">Skills</h3>
                        <div className="flex flex-wrap gap-2">
                            {job.skills.map(skill => (
                                <span key={skill} className="px-3 py-1 bg-brand-50 text-brand-700 text-sm rounded-full border border-brand-200">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t border-brand-100 bg-brand-50/50 flex justify-end gap-3 sticky bottom-0">
                    <Button variant="outline" onClick={onClose}>Close</Button>
                    <a href={job.applyUrl} target="_blank" rel="noopener noreferrer">
                        <Button className="bg-accent hover:bg-accent/90 text-white gap-2">
                            Apply Now <ExternalLink className="h-4 w-4" />
                        </Button>
                    </a>
                </div>
            </div>
        </div>
    )
}

export default JobDetailsModal
