import { useState, useEffect } from "react"
import { FileText, CheckCircle, AlertCircle, Copy, ExternalLink, ShieldCheck, Clock } from "lucide-react"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"
import { cn } from "../lib/utils"

const STEPS = [
    { id: "setup", label: "Project Setup & Dataset" },
    { id: "dashboard", label: "Dashboard Implementation" },
    { id: "prefs", label: "Preference Logic" },
    { id: "scoring", label: "Match Score Engine" },
    { id: "digest", label: "Daily Digest Engine" },
    { id: "status", label: "Status Tracking" },
    { id: "tests", label: "Test Checklist System" },
    { id: "proof", label: "Final Proof & Polish" }
]

const ProofPage = () => {
    const [links, setLinks] = useState(() => {
        try {
            const saved = localStorage.getItem("jobTrackerProofLinks")
            return saved ? JSON.parse(saved) : { lovable: "", github: "", deployed: "" }
        } catch {
            return { lovable: "", github: "", deployed: "" }
        }
    })

    const [testCount] = useState(() => {
        try {
            const saved = localStorage.getItem("jobTrackerTestStatus")
            if (saved) {
                const checks = JSON.parse(saved)
                return Object.values(checks).filter(Boolean).length
            }
            return 0
        } catch {
            return 0
        }
    })

    const [copied, setCopied] = useState(false)

    useEffect(() => {
        localStorage.setItem("jobTrackerProofLinks", JSON.stringify(links))
    }, [links])

    const isValidUrl = (url) => {
        try {
            if (!url) return false
            new URL(url)
            return true
        } catch {
            return false
        }
    }

    const allLinksValid = isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.deployed)
    const testsPassed = testCount >= 10
    const canShip = allLinksValid && testsPassed

    // Status Logic
    let status = "In Progress"
    let statusColor = "bg-blue-100 text-blue-700 border-blue-200"
    let statusDot = "bg-blue-500"

    if (!testsPassed && !links.lovable && !links.github && !links.deployed && testCount === 0) {
        status = "Not Started"
        statusColor = "bg-gray-100 text-gray-500 border-gray-200"
        statusDot = "bg-gray-400"
    } else if (canShip) {
        status = "Shipped"
        statusColor = "bg-green-100 text-green-700 border-green-200"
        statusDot = "bg-green-500"
    }

    const handleCopy = () => {
        const text = `Job Notification Tracker — Final Submission

Lovable Project:
${links.lovable}

GitHub Repository:
${links.github}

Live Deployment:
${links.deployed}

Core Features:
- Intelligent match scoring
- Daily digest simulation
- Status tracking
- Test checklist enforced`

        navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="pb-24">
            <div className="max-w-3xl mx-auto">
                <div className="flex flex-col items-center justify-center text-center space-y-6 mb-12 animate-fade-in">
                    <div className="relative group">
                        <div className="absolute inset-0 bg-blue-400 blur-xl opacity-20 group-hover:opacity-40 transition-opacity rounded-full"></div>
                        <div className="relative h-20 w-20 bg-white text-blue-600 rounded-2xl shadow-xl flex items-center justify-center border border-blue-100 transform group-hover:scale-105 transition-transform duration-300">
                            <FileText className="h-10 w-10" />
                        </div>
                    </div>

                    <div>
                        <h1 className="text-4xl font-serif font-bold text-gray-900 mb-2 tracking-tight">Proof of Work</h1>
                        <p className="text-gray-500 text-lg">
                            Project 1 — <span className="text-indigo-600 font-semibold">Job Notification Tracker</span>
                        </p>
                    </div>

                    <div className={cn(
                        "px-6 py-2 rounded-full text-sm font-bold border flex items-center gap-2 shadow-sm transition-all duration-300",
                        statusColor
                    )}>
                        <div className={cn("w-2.5 h-2.5 rounded-full animate-pulse", statusDot)} />
                        {status}
                    </div>
                </div>

                {/* Step Summary */}
                <div className="bg-white/80 backdrop-blur-md rounded-2xl border border-white/50 p-8 mb-8 shadow-xl hover:shadow-2xl transition-all duration-300">
                    <h3 className="font-bold text-xl mb-6 text-gray-800 flex items-center gap-2">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-600">Development Journey</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {STEPS.map((step, index) => {
                            const isLastStep = index === STEPS.length - 1
                            const isCompleted = !isLastStep || (isLastStep && canShip)

                            return (
                                <div key={step.id} className={cn(
                                    "flex items-center justify-between p-3 rounded-xl border transition-all duration-200",
                                    isCompleted
                                        ? "bg-green-50/50 border-green-100 hover:bg-green-50"
                                        : "bg-white border-gray-100 hover:border-orange-200"
                                )}>
                                    <div className="flex items-center gap-3 text-sm">
                                        {isCompleted ? (
                                            <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                                <CheckCircle className="w-4 h-4" />
                                            </div>
                                        ) : (
                                            <div className="h-6 w-6 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                                                <Clock className="w-4 h-4" />
                                            </div>
                                        )}
                                        <span className={cn("font-medium", isCompleted ? "text-gray-700" : "text-gray-500")}>
                                            {step.label}
                                        </span>
                                    </div>
                                    <span className={cn(
                                        "text-[10px] uppercase tracking-wider px-2 py-1 rounded-md font-bold",
                                        isCompleted ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                                    )}>
                                        {isCompleted ? "Done" : "Pending"}
                                    </span>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Validation Requirements */}
                <div className="grid gap-6 mb-8">
                    <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-lg">
                        <h3 className="font-bold text-lg mb-6 text-gray-800 flex items-center gap-2">
                            <ShieldCheck className="w-6 h-6 text-indigo-500" />
                            <span>Validation Gateway</span>
                        </h3>

                        <div className="space-y-4 mb-8">
                            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 transition-colors hover:border-gray-300">
                                <div className="flex items-center gap-4">
                                    <div className={cn("w-3 h-3 rounded-full shadow-sm", testsPassed ? "bg-green-500" : "bg-red-500")} />
                                    <span className="font-medium text-gray-900">Test Checklist (10 Items)</span>
                                </div>
                                <span className={cn("text-sm font-bold px-3 py-1 rounded-lg", testsPassed ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700")}>
                                    {testsPassed ? "Passed" : `${testCount}/10 Passed`}
                                </span>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 transition-colors hover:border-gray-300">
                                <div className="flex items-center gap-4">
                                    <div className={cn("w-3 h-3 rounded-full shadow-sm", allLinksValid ? "bg-green-500" : "bg-red-500")} />
                                    <span className="font-medium text-gray-900">Project Links (3 URLs)</span>
                                </div>
                                <span className={cn("text-sm font-bold px-3 py-1 rounded-lg", allLinksValid ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700")}>
                                    {allLinksValid ? "Valid" : "Missing / Invalid"}
                                </span>
                            </div>
                        </div>

                        <div className="space-y-5">
                            <div className="space-y-2">
                                <Label htmlFor="lovable" className="text-gray-700 font-medium">Lovable Project Link</Label>
                                <Input
                                    id="lovable"
                                    placeholder="https://lovable.dev/..."
                                    value={links.lovable}
                                    onChange={(e) => setLinks(p => ({ ...p, lovable: e.target.value }))}
                                    className={cn(
                                        "h-12 transition-all duration-200",
                                        !isValidUrl(links.lovable) && links.lovable && "border-red-300 focus-visible:ring-red-200 bg-red-50/50",
                                        isValidUrl(links.lovable) && "border-green-300 focus-visible:ring-green-200 bg-green-50/30"
                                    )}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="github" className="text-gray-700 font-medium">GitHub Repository</Label>
                                <Input
                                    id="github"
                                    placeholder="https://github.com/..."
                                    value={links.github}
                                    onChange={(e) => setLinks(p => ({ ...p, github: e.target.value }))}
                                    className={cn(
                                        "h-12 transition-all duration-200",
                                        !isValidUrl(links.github) && links.github && "border-red-300 focus-visible:ring-red-200 bg-red-50/50",
                                        isValidUrl(links.github) && "border-green-300 focus-visible:ring-green-200 bg-green-50/30"
                                    )}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="deployed" className="text-gray-700 font-medium">Live Deployment URL</Label>
                                <Input
                                    id="deployed"
                                    placeholder="https://vercel.app/..."
                                    value={links.deployed}
                                    onChange={(e) => setLinks(p => ({ ...p, deployed: e.target.value }))}
                                    className={cn(
                                        "h-12 transition-all duration-200",
                                        !isValidUrl(links.deployed) && links.deployed && "border-red-300 focus-visible:ring-red-200 bg-red-50/50",
                                        isValidUrl(links.deployed) && "border-green-300 focus-visible:ring-green-200 bg-green-50/30"
                                    )}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <Button
                    size="lg"
                    className={cn(
                        "w-full h-16 text-lg gap-3 shadow-xl transition-all duration-300 transform",
                        canShip
                            ? "bg-slate-900 hover:bg-black text-white hover:scale-[1.02] hover:shadow-2xl"
                            : "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
                    )}
                    disabled={!canShip}
                    onClick={handleCopy}
                >
                    {copied ? <CheckCircle className="w-6 h-6 text-green-400" /> : <Copy className="w-6 h-6" />}
                    {copied ? "Copied to Clipboard!" : "Copy Final Submission"}
                </Button>

                {canShip && (
                    <div className="mt-6 text-center animate-fade-in">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full border border-green-100">
                            <CheckCircle className="w-4 h-4" />
                            <span className="font-medium text-sm">Ready to submit! Paste this into the LMS.</span>
                        </div>
                    </div>
                )}

                {!testsPassed && (
                    <div className="mt-6 text-center">
                        <a href="/jt/07-test" className="inline-flex items-center gap-2 text-red-500 hover:text-red-700 transition-colors font-medium">
                            <AlertCircle className="w-4 h-4" />
                            Complete the 10-point checklist to proceed &rarr;
                        </a>
                    </div>
                )}
            </div>
        </div>
    )
}

export default ProofPage
