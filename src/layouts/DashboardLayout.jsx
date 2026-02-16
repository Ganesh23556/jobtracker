import { LayoutDashboard, Settings, User, LogOut } from "lucide-react"
import { Button } from "../components/ui/button"

const Sidebar = () => {
    return (
        <div className="w-64 bg-white border-r border-border h-full flex flex-col">
            <div className="p-6 border-b border-border">
                <h2 className="text-xl font-bold text-primary flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">K</div>
                    KodNest
                </h2>
            </div>
            <nav className="flex-1 p-4 space-y-2">
                <Button variant="ghost" className="w-full justify-start gap-3" size="lg">
                    <LayoutDashboard className="w-5 h-5" />
                    Dashboard
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3" size="lg">
                    <User className="w-5 h-5" />
                    Profile
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3" size="lg">
                    <Settings className="w-5 h-5" />
                    Settings
                </Button>
            </nav>
            <div className="p-4 border-t border-border">
                <Button variant="ghost" className="w-full justify-start gap-3 text-red-500 hover:bg-red-50 hover:text-red-600">
                    <LogOut className="w-5 h-5" />
                    Logout
                </Button>
            </div>
        </div>
    )
}

const Header = () => {
    return (
        <header className="h-16 bg-white border-b border-border flex items-center justify-between px-8">
            <h1 className="text-lg font-semibold text-foreground">Overview</h1>
            <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-medium">
                    JD
                </div>
            </div>
        </header>
    )
}

const DashboardLayout = ({ children }) => {
    return (
        <div className="flex h-screen bg-background">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header />
                <main className="flex-1 overflow-auto p-8">
                    {children}
                </main>
            </div>
        </div>
    )
}

export default DashboardLayout
