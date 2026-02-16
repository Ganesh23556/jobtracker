import PreferenceForm from "../components/PreferenceForm"

const SettingsPage = () => {
    return (
        <div className="max-w-2xl mx-auto space-y-8 container px-4 py-8">
            <div className="space-y-2">
                <h1 className="text-3xl font-serif font-bold text-brand-900">Preferences</h1>
                <p className="text-brand-500">Configure your tracking parameters to get the best matches.</p>
            </div>

            <PreferenceForm />
        </div>
    )
}

export default SettingsPage
