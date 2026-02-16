import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { MapPin, Briefcase, Clock, Bookmark, BookmarkCheck, ExternalLink, IndianRupee, ChevronDown } from 'lucide-react';
import { getScoreColor } from '../lib/scoring';
import { cn } from '../lib/utils';
import { JOB_STATUSES, getStatusColor, updateJobStatus, getJobStatus } from '../lib/status';

const JobCard = ({ job, isSaved, onToggleSave, onView, matchScore, onStatusChange }) => {
    const {
        id,
        title,
        company,
        location,
        mode,
        experience,
        salaryRange,
        postedDaysAgo,
        source,
        skills,
        applyUrl
    } = job;

    const [status, setStatus] = useState(getJobStatus(id));
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Sync if external update happens (e.g. from parent re-render)
    useEffect(() => {
        setStatus(getJobStatus(id));
    }, [id]);

    const handleStatusUpdate = (newStatus) => {
        updateJobStatus(id, newStatus, job);
        setStatus(newStatus);
        setIsMenuOpen(false);
        // Call parent if provided, to trigger toasts or refresh
        if (onStatusChange) onStatusChange(newStatus);
    };

    return (
        <div className="group relative bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300 hover:border-blue-100 flex flex-col h-full">
            {/* Click overlap mask to close menu if open */}
            {isMenuOpen && (
                <div
                    className="fixed inset-0 z-10 cursor-default"
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsMenuOpen(false);
                    }}
                />
            )}

            <div className="flex justify-between items-start mb-3">
                <div className="flex-1 pr-2">
                    <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                            {title}
                        </h3>
                        {matchScore !== null && matchScore !== undefined && (
                            <span className={cn("text-xs font-bold px-2 py-0.5 rounded border flex-shrink-0", getScoreColor(matchScore))}>
                                {matchScore}% Match
                            </span>
                        )}
                    </div>
                    <div className="flex justify-between items-center">
                        <p className="text-sm font-medium text-gray-600">{company}</p>
                        <span className="text-xs font-semibold px-2 py-1 rounded bg-blue-50 text-blue-700">
                            {source}
                        </span>
                    </div>
                </div>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onToggleSave(job.id);
                    }}
                    className="text-gray-400 hover:text-blue-600 transition-colors flex-shrink-0 ml-2"
                >
                    {isSaved ? <BookmarkCheck className="w-6 h-6 text-blue-600 fill-current" /> : <Bookmark className="w-6 h-6" />}
                </button>
            </div>

            <div className="flex flex-wrap gap-y-2 gap-x-4 text-sm text-gray-500 mb-4">
                <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{location} ({mode})</span>
                </div>
                <div className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" />
                    <span>{experience}</span>
                </div>
                <div className="flex items-center gap-1">
                    <IndianRupee className="w-4 h-4" />
                    <span>{salaryRange}</span>
                </div>
                <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{postedDaysAgo === 0 ? "Today" : `${postedDaysAgo}d ago`}</span>
                </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
                {skills.slice(0, 3).map((skill, index) => (
                    <span
                        key={index}
                        className="px-2 py-1 bg-gray-50 text-gray-600 text-xs rounded-md border border-gray-100"
                    >
                        {skill}
                    </span>
                ))}
                {skills.length > 3 && (
                    <span className="px-2 py-1 text-xs text-gray-400">+{skills.length - 3} more</span>
                )}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-50 mt-auto">
                {/* Status Dropdown */}
                <div className="relative z-20">
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsMenuOpen(!isMenuOpen);
                        }}
                        className={cn("flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-semibold border transition-all shadow-sm hover:shadow", getStatusColor(status))}
                    >
                        {status} <ChevronDown className="w-3 h-3" />
                    </button>

                    {isMenuOpen && (
                        <div className="absolute top-full left-0 mt-2 w-40 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden ring-1 ring-black ring-opacity-5">
                            {Object.values(JOB_STATUSES).map((s) => (
                                <button
                                    key={s}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleStatusUpdate(s);
                                    }}
                                    className={cn(
                                        "w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors flex items-center gap-2",
                                        status === s ? "font-semibold text-blue-600 bg-blue-50" : "text-gray-700"
                                    )}
                                >
                                    <span className={cn("w-2 h-2 rounded-full", getStatusColor(s).split(' ')[0].replace('bg-', 'bg-').replace('100', '500'))}></span>
                                    {s}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => onView(job)}>
                        View Details
                    </Button>
                    <Button size="sm" className="gap-1 bg-brand-900 hover:bg-brand-800" onClick={() => window.open(applyUrl, '_blank')}>
                        Apply <ExternalLink className="w-3 h-3" />
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default JobCard;
