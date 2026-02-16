import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Rocket, CheckCircle, ShieldCheck } from "lucide-react"
import { Button } from "../components/ui/button"

const ShipPage = () => {
    const navigate = useNavigate()
    const [authorized] = useState(() => {
        try {
            const saved = localStorage.getItem("jobTrackerTestStatus")
            if (saved) {
                const checks = JSON.parse(saved)
                return Object.values(checks).filter(Boolean).length >= 10
            }
        } catch {
            return false
        }
        return false
    })

    useEffect(() => {
        if (!authorized) {
            navigate("/jt/07-test")
        }
    }, [authorized, navigate])

    if (!authorized) return null

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center text-center p-4 bg-gradient-to-b from-white to-green-50">
            <div className="mb-8 relative">
                <div className="absolute inset-0 bg-green-200 blur-xl rounded-full opacity-50 animate-pulse"></div>
                <div className="relative bg-white p-6 rounded-2xl shadow-xl border border-green-100">
                    <Rocket className="w-16 h-16 text-green-600" />
                </div>
            </div>

            <h1 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">
                Ready for Deployment
            </h1>

            <div className="max-w-md space-y-4 mb-8">
                <div className="flex items-center gap-2 text-green-700 bg-green-100 px-4 py-2 rounded-full mx-auto w-fit text-sm font-medium">
                    <ShieldCheck className="w-4 h-4" /> All QA Checks Passed
                </div>
                <p className="text-gray-600 text-lg">
                    The system has been verified and is ready for production release.
                    Great work on the upgrade!
                </p>
            </div>

            <Button
                size="lg"
                className="h-14 px-8 text-lg bg-gray-900 text-white hover:bg-black shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1"
                onClick={() => alert("Deployment pipeline triggered! (Simulated)")}
            >
                Start Deployment Sequence
            </Button>

            <p className="text-xs text-gray-400 mt-6">Version 2.0.0-rc1 • Build #4829</p>
        </div>
    )
}

export default ShipPage
