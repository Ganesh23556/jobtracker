import { Button } from "../components/ui/button"
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

const LandingPage = () => {
    return (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-8 max-w-3xl mx-auto">
            <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-serif font-bold leading-tight text-brand-900">
                    Stop Missing <span className="text-accent italic">The Right</span> Jobs.
                </h1>
                <p className="text-lg md:text-xl text-brand-500 max-w-2xl mx-auto leading-relaxed">
                    Precision-matched job discovery delivered daily at 9AM.
                    No noise, just relevance.
                </p>
            </div>

            <div className="flex gap-4 items-center justify-center">
                <Link to="/settings">
                    <Button size="lg" className="h-12 px-8 text-base bg-accent hover:bg-accent/90 text-white">
                        Start Tracking <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </Link>
                <Button variant="outline" size="lg" className="h-12 px-8 text-base">
                    View Example Digest
                </Button>
            </div>

            <div className="pt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                <div className="p-6 bg-white rounded-xl border border-brand-100 shadow-sm">
                    <h3 className="font-serif text-lg font-semibold mb-2">Curated Daily</h3>
                    <p className="text-brand-500 text-sm">We scan thousands of sources so you don't have to.</p>
                </div>
                <div className="p-6 bg-white rounded-xl border border-brand-100 shadow-sm">
                    <h3 className="font-serif text-lg font-semibold mb-2">High Precision</h3>
                    <p className="text-brand-500 text-sm">Filters that actually understand your seniority and stack.</p>
                </div>
                <div className="p-6 bg-white rounded-xl border border-brand-100 shadow-sm">
                    <h3 className="font-serif text-lg font-semibold mb-2">Zero Noise</h3>
                    <p className="text-brand-500 text-sm">No promoted listings or irrelevant spam.</p>
                </div>
            </div>
        </div>
    )
}

export default LandingPage
