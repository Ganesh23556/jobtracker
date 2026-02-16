export const JOB_STATUSES = {
    NOT_APPLIED: "Not Applied",
    APPLIED: "Applied",
    REJECTED: "Rejected",
    SELECTED: "Selected"
};

export const getStatusColor = (status) => {
    switch (status) {
        case JOB_STATUSES.APPLIED:
            return "bg-blue-100 text-blue-700 border-blue-200";
        case JOB_STATUSES.REJECTED:
            return "bg-red-100 text-red-700 border-red-200";
        case JOB_STATUSES.SELECTED:
            return "bg-green-100 text-green-700 border-green-200";
        default:
            return "bg-gray-100 text-gray-500 border-gray-200";
    }
};

export const getJobStatus = (jobId) => {
    try {
        const statuses = JSON.parse(localStorage.getItem("jobTrackerStatus") || "{}");
        return statuses[jobId] || JOB_STATUSES.NOT_APPLIED;
    } catch (e) {
        console.error("Error reading status", e);
        return JOB_STATUSES.NOT_APPLIED;
    }
};

export const updateJobStatus = (jobId, status, jobDetails) => {
    try {
        // 1. Update Status Map
        const statuses = JSON.parse(localStorage.getItem("jobTrackerStatus") || "{}");
        statuses[jobId] = status;
        localStorage.setItem("jobTrackerStatus", JSON.stringify(statuses));

        // 2. Add to History (if not "Not Applied" initially, or maybe always log changes?)
        // We will log all changes except "Not Applied" if it was already "Not Applied" (which is default)
        // actually simple log is better.

        const history = JSON.parse(localStorage.getItem("jobTrackerStatusHistory") || "[]");
        const newEntry = {
            id: Date.now(),
            jobId,
            jobTitle: jobDetails.title,
            company: jobDetails.company,
            status,
            date: new Date().toISOString()
        };

        // Keep last 50 updates
        const updatedHistory = [newEntry, ...history].slice(0, 50);
        localStorage.setItem("jobTrackerStatusHistory", JSON.stringify(updatedHistory));

        return true;
    } catch (e) {
        console.error("Error updating status", e);
        return false;
    }
};

export const getRecentStatusUpdates = () => {
    try {
        return JSON.parse(localStorage.getItem("jobTrackerStatusHistory") || "[]");
    } catch (e) {
        return [];
    }
};
