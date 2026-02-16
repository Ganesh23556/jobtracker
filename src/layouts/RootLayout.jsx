import { Link, useLocation } from "react-router-dom"
import { cn } from "../lib/utils"
import { Button } from "../components/ui/button"

const RootLayout = ({ children }) => {
    const location = useLocation()

    const navItems = [
        { name: "Dashboard", path: "/dashboard" },
        { name: "Saved", path: "/saved" },
        { name: "Digest", path: "/digest" },
        { name: "Settings", path: "/settings" },
        { name: "Proof", path: "/proof" },
    ]

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 font-sans text-brand-900">
            <header className="sticky top-0 z-50 w-full border-b border-brand-200 bg-white/80 backdrop-blur-sm">
                <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8">
                    <div className="flex items-center gap-8">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-lg bg-accent flex items-center justify-center text-white font-serif font-bold text-xl">
                                J
                            </div>
                            <span className="font-serif text-xl font-bold tracking-tight text-brand-900">
                                JobTracker
                            </span>
                        </Link>

                        <nav className="hidden md:flex items-center gap-6">
                            {navItems.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={cn(
                                        "text-sm font-medium transition-colors hover:text-accent",
                                        location.pathname === item.path
                                            ? "text-accent font-semibold"
                                            : "text-brand-500"
                                    )}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Placeholder for future user menu */}
                        <div className="h-8 w-8 rounded-full bg-brand-200 flex items-center justify-center text-xs font-serif text-brand-600">
                            JD
                        </div>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 sm:px-8">
                {children}
            </main>
        </div>
    )
}

export default RootLayout
