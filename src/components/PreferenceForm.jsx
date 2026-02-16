import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Save } from 'lucide-react';

const LOCATIONS = ["Bangalore", "Hyderabad", "Pune", "Chennai", "Gurgaon", "Mumbai", "Remote", "Delhi NCR", "Noida"];
const MODES = ["Onsite", "Hybrid", "Remote"];
const EXPERIENCE_LEVELS = ["Fresher", "0-1", "1-3", "3-5"];

const PreferenceForm = () => {
    const [preferences, setPreferences] = useState({
        roleKeywords: [],
        preferredLocations: [],
        preferredMode: [],
        experienceLevel: "",
        skills: [],
        minMatchScore: 40
    });

    const [inputs, setInputs] = useState({
        roleKeywords: "",
        skills: ""
    });

    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const savedPrefs = localStorage.getItem("jobTrackerPreferences");
        if (savedPrefs) {
            const parsed = JSON.parse(savedPrefs);
            setPreferences(parsed);
            setInputs({
                roleKeywords: parsed.roleKeywords.join(", "),
                skills: parsed.skills.join(", ")
            });
        }
    }, []);

    const handleSave = () => {
        const newPrefs = {
            ...preferences,
            roleKeywords: inputs.roleKeywords.split(",").map(s => s.trim()).filter(Boolean),
            skills: inputs.skills.split(",").map(s => s.trim()).filter(Boolean)
        };

        localStorage.setItem("jobTrackerPreferences", JSON.stringify(newPrefs));
        setPreferences(newPrefs);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const toggleSelection = (field, value) => {
        setPreferences(prev => {
            const current = prev[field];
            const updated = current.includes(value)
                ? current.filter(item => item !== value)
                : [...current, value];
            return { ...prev, [field]: updated };
        });
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-brand-100 space-y-6">
            <div>
                <h3 className="text-lg font-serif font-semibold text-brand-900 mb-4">Job Preferences</h3>

                {/* Role Keywords */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Target Roles (comma separated)</label>
                    <input
                        type="text"
                        className="w-full p-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="e.g. Frontend Developer, React Intern, SDE"
                        value={inputs.roleKeywords}
                        onChange={(e) => setInputs(prev => ({ ...prev, roleKeywords: e.target.value }))}
                    />
                </div>

                {/* Locations */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Locations</label>
                    <div className="flex flex-wrap gap-2">
                        {LOCATIONS.map(loc => (
                            <button
                                key={loc}
                                onClick={() => toggleSelection('preferredLocations', loc)}
                                className={`px-3 py-1 text-sm rounded-full border transition-colors ${preferences.preferredLocations.includes(loc)
                                        ? "bg-blue-600 text-white border-blue-600"
                                        : "bg-white text-gray-600 border-gray-200 hover:border-blue-400"
                                    }`}
                            >
                                {loc}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Work Mode */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Work Mode</label>
                    <div className="flex gap-4">
                        {MODES.map(mode => (
                            <label key={mode} className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={preferences.preferredMode.includes(mode)}
                                    onChange={() => toggleSelection('preferredMode', mode)}
                                    className="rounded text-blue-600 focus:ring-blue-500"
                                />
                                <span className="text-sm text-gray-700">{mode}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Experience Level */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Experience Level</label>
                    <select
                        className="w-full p-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                        value={preferences.experienceLevel}
                        onChange={(e) => setPreferences(prev => ({ ...prev, experienceLevel: e.target.value }))}
                    >
                        <option value="">Select Level</option>
                        {EXPERIENCE_LEVELS.map(exp => (
                            <option key={exp} value={exp}>{exp}</option>
                        ))}
                    </select>
                </div>

                {/* Skills */}
                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Key Skills (comma separated)</label>
                    <input
                        type="text"
                        className="w-full p-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="e.g. React, Python, Java, AWS"
                        value={inputs.skills}
                        onChange={(e) => setInputs(prev => ({ ...prev, skills: e.target.value }))}
                    />
                </div>

                {/* Threshold Slider */}
                <div className="mb-6">
                    <div className="flex justify-between items-center mb-1">
                        <label className="block text-sm font-medium text-gray-700">Minimum Match Score</label>
                        <span className="text-sm font-bold text-blue-600">{preferences.minMatchScore}%</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        step="5"
                        value={preferences.minMatchScore}
                        onChange={(e) => setPreferences(prev => ({ ...prev, minMatchScore: parseInt(e.target.value) }))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <p className="text-xs text-gray-500 mt-1">Jobs below this score will be hidden when "Show matches only" is enabled.</p>
                </div>

                <Button onClick={handleSave} className="w-full gap-2">
                    {saved ? "Saved!" : "Save Preferences"} <Save className="w-4 h-4" />
                </Button>
            </div>
        </div>
    );
};

export default PreferenceForm;
