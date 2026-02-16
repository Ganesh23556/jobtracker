import { useState, useEffect } from "react"
import { CheckCircle2, Circle, RotateCcw, Lock } from "lucide-react"
import { Button } from "../components/ui/button"
import { Link } from "react-router-dom"
import { cn } from "../lib/utils"

const CHECKLIST_ITEMS = [
    { id: "prefs_persist", label: "Preferences persist after refresh", tip: "Reload page and check Settings" },
    { id: "match_score", label: "Match score calculates correctly", tip: "Verify scores on Dashboard" },
    { id: "match_toggle", label: "'Show only matches' toggle works", tip: "Filter bar toggle hides low scores" },
    { id: "save_persist", label: "Save job persists after refresh", tip: "Reload page and check Saved tab" },
    { id: "apply_link", label: "Apply opens in new tab", tip: "Click Apply on any job" },
    { id: "status_persist", label: "Status update persists after refresh", tip: "Change status -> Reload" },
    { id: "status_filter", label: "Status filter works correctly", tip: "Filter by 'Applied' or 'Rejected'" },
    { id: "digest_gen", label: "Digest generates top 10 by score", tip: "Check /digest logic" },
    { id: "digest_persist", label: "Digest persists for the day", tip: "Reload /digest, same jobs should appear" },
    { id: "no_console_errors", label: "No console errors on main pages", tip: "Open DevTools (F12)" },
]

const TestPage = () => {
    const [checks, setChecks] = useState(() => {
        try {
            const saved = localStorage.getItem("jobTrackerTestStatus")
            return saved ? JSON.parse(saved) : {}
        } catch {
            return {}
        }
    })
    // Calculate progress directly from checks
    const progress = Object.values(checks).filter(Boolean).length

    // Persist checks whenever they change
    useEffect(() => {
        if (Object.keys(checks).length > 0) {
            localStorage.setItem("jobTrackerTestStatus", JSON.stringify(checks))
        }
    }, [checks])

    const toggleCheck = (id) => {
        setChecks(prev => ({ ...prev, [id]: !prev[id] }))
    }

    const resetChecks = () => {
        if (confirm("Reset all test progress?")) {
            setChecks({})
        }
    }

    const allPassed = progress === CHECKLIST_ITEMS.length

    return (
        <div className="container mx-auto px-4 py-8 max-w-2xl">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">System Verification</h1>
                    <p className="text-gray-500 text-sm">Pre-flight checklist for Job Notification Tracker</p>
                </div>
                <Button variant="ghost" size="sm" onClick={resetChecks} className="text-gray-400 hover:text-red-500">
                    <RotateCcw className="w-4 h-4 mr-1" /> Reset
                </Button>
            </div>

            <div className={cn(
                "p-4 rounded-xl border mb-8 flex justify-between items-center transition-colors",
                allPassed ? "bg-green-50 border-green-200" : "bg-gray-50 border-gray-200"
            )}>
                <div>
                    <h2 className={cn("text-lg font-bold", allPassed ? "text-green-800" : "text-gray-700")}>
                        Tests Passed: {progress} / {CHECKLIST_ITEMS.length}
                    </h2>
                    {!allPassed && (
                        <p className="text-sm text-gray-500 mt-1">Resolve all issues before shipping.</p>
                    )}
                </div>
                {allPassed && <CheckCircle2 className="w-8 h-8 text-green-600" />}
            </div>

            <div className="space-y-3 mb-8">
                {CHECKLIST_ITEMS.map((item) => (
                    <div
                        key={item.id}
                        className={cn(
                            "flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-all hover:shadow-sm",
                            checks[item.id] ? "bg-blue-50 border-blue-200" : "bg-white border-gray-100"
                        )}
                        onClick={() => toggleCheck(item.id)}
                    >
                        <div className={cn("mt-0.5", checks[item.id] ? "text-blue-600" : "text-gray-300")}>
                            {checks[item.id] ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                        </div>
                        <div>
                            <p className={cn("font-medium", checks[item.id] ? "text-blue-900" : "text-gray-700")}>
                                {item.label}
                            </p>
                            <p className="text-xs text-gray-400 mt-0.5">{item.tip}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="border-t pt-6">
                {allPassed ? (
                    <Link to="/jt/08-ship">
                        <Button className="w-full h-12 text-lg bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-200">
                            Ready to Ship 🚀
                        </Button>
                    </Link>
                ) : (
                    <Button disabled className="w-full h-12 text-lg gap-2 cursor-not-allowed bg-gray-100 text-gray-400">
                        <Lock className="w-4 h-4" /> Complete Checklist to Ship
                    </Button>
                )}
            </div>
        </div>
    )
}

export default TestPage
