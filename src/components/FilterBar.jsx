import React from 'react';
import { Search, MapPin, Briefcase, Filter } from 'lucide-react';
import { Button } from './ui/button';

const FilterBar = ({ filters, setFilters, onReset, hasPreferences }) => {
    const handleChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* Search */}
                <div className="relative md:col-span-1">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search role or company..."
                        className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={filters.keyword}
                        onChange={(e) => handleChange('keyword', e.target.value)}
                    />
                </div>

                {/* Location */}
                <div className="relative">
                    <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <select
                        className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
                        value={filters.location}
                        onChange={(e) => handleChange('location', e.target.value)}
                    >
                        <option value="">All Locations</option>
                        <option value="Bangalore">Bangalore</option>
                        <option value="Hyderabad">Hyderabad</option>
                        <option value="Pune">Pune</option>
                        <option value="Chennai">Chennai</option>
                        <option value="Gurgaon">Gurgaon</option>
                        <option value="Mumbai">Mumbai</option>
                        <option value="Remote">Remote</option>
                        <option value="Pan India">Pan India</option>
                    </select>
                </div>

                {/* Experience */}
                <div className="relative">
                    <Briefcase className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <select
                        className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
                        value={filters.experience}
                        onChange={(e) => handleChange('experience', e.target.value)}
                    >
                        <option value="">Any Experience</option>
                        <option value="Fresher">Fresher</option>
                        <option value="0-1">0-1 Years</option>
                        <option value="1-3">1-3 Years</option>
                        <option value="3-5">3-5 Years</option>
                        <option value="5+">5 and more</option>
                    </select>
                </div>

                {/* Mode */}
                <div className="relative">
                    <Filter className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <select
                        className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
                        value={filters.mode}
                        onChange={(e) => handleChange('mode', e.target.value)}
                    >
                        <option value="">Any Mode</option>
                        <option value="Onsite">Onsite</option>
                        <option value="Hybrid">Hybrid</option>
                        <option value="Remote">Remote</option>
                    </select>
                </div>

                {/* Status Filter */}
                <div className="relative">
                    <select
                        className="w-full px-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white font-medium text-gray-700"
                        value={filters.status}
                        onChange={(e) => handleChange('status', e.target.value)}
                    >
                        <option value="">Status: All</option>
                        <option value="Not Applied">Status: Not Applied</option>
                        <option value="Applied">Status: Applied</option>
                        <option value="Rejected">Status: Rejected</option>
                        <option value="Selected">Status: Selected</option>
                    </select>
                </div>
            </div>

            <div className="flex justify-between items-center border-t border-gray-50 pt-3">
                <div className="flex flex-col md:flex-row gap-4 items-center">
                    <select
                        className="text-sm border-none bg-transparent font-medium text-gray-600 focus:ring-0 cursor-pointer"
                        value={filters.sortBy}
                        onChange={(e) => handleChange('sortBy', e.target.value)}
                    >
                        <option value="latest">Sort by: Latest</option>
                        <option value="matchScore">Sort by: Match Score</option>
                        <option value="salary">Sort by: Salary</option>
                    </select>

                    {hasPreferences && (
                        <label className="flex items-center space-x-2 text-sm text-gray-700 cursor-pointer select-none">
                            <input
                                type="checkbox"
                                checked={filters.showMatchesOnly}
                                onChange={(e) => handleChange('showMatchesOnly', e.target.checked)}
                                className="rounded text-blue-600 focus:ring-blue-500"
                            />
                            <span className="font-medium">Show only matches</span>
                        </label>
                    )}
                </div>
                <Button variant="ghost" size="sm" onClick={onReset} className="text-gray-500 hover:text-red-500">
                    Reset Filters
                </Button>
            </div>
        </div>
    );
};

export default FilterBar;
