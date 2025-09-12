import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

export function BareillyChart() {
    const [selectedArea, setSelectedArea] = useState(null);

    // Area-wise population data
    const areaData = [
        { name: "Civil Lines", population: 125000, density: 0.85, color: "bg-red-500" },
        { name: "Cantonment", population: 98000, density: 0.75, color: "bg-orange-400" },
        { name: "Railway Station", population: 87000, density: 0.72, color: "bg-orange-400" },
        { name: "CB Ganj", population: 76000, density: 0.65, color: "bg-yellow-300" },
        { name: "Pilibhit Road", population: 65000, density: 0.55, color: "bg-yellow-300" },
        { name: "Subhash Nagar", population: 54000, density: 0.45, color: "bg-green-300" },
        { name: "Nawabganj", population: 43000, density: 0.35, color: "bg-green-300" },
        { name: "Satellite Towns", population: 32000, density: 0.25, color: "bg-green-200" }
    ];

    // Traffic data by time
    const trafficData = [
        { time: "6 AM", traffic: 15, congestion: "Low" },
        { time: "7 AM", traffic: 35, congestion: "Medium" },
        { time: "8 AM", traffic: 75, congestion: "High" },
        { time: "9 AM", traffic: 85, congestion: "Very High" },
        { time: "10 AM", traffic: 65, congestion: "High" },
        { time: "11 AM", traffic: 45, congestion: "Medium" },
        { time: "12 PM", traffic: 55, congestion: "Medium" },
        { time: "1 PM", traffic: 50, congestion: "Medium" },
        { time: "2 PM", traffic: 40, congestion: "Medium" },
        { time: "3 PM", traffic: 45, congestion: "Medium" },
        { time: "4 PM", traffic: 55, congestion: "Medium" },
        { time: "5 PM", traffic: 80, congestion: "Very High" },
        { time: "6 PM", traffic: 90, congestion: "Very High" },
        { time: "7 PM", traffic: 70, congestion: "High" },
        { time: "8 PM", traffic: 45, congestion: "Medium" },
        { time: "9 PM", traffic: 25, congestion: "Low" },
        { time: "10 PM", traffic: 15, congestion: "Low" }
    ];

    // Population chart data
    const populationChartData = areaData.map(area => ({
        area: area.name,
        population: area.population / 1000, // Convert to thousands
        density: area.density * 100
    }));
    return (

        <section className="bg-white py-16">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Bareilly City Analytics</h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Population Heat Map with Area Labels */}
                    <div className="bg-white rounded-lg shadow-lg p-6 border">
                        <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                            <div className="w-4 h-4 bg-red-500 rounded-full mr-3"></div>
                            Population Density by Area
                        </h3>

                        {/* Interactive Heat Map */}
                        <div className="relative mb-6">
                            <div className="grid grid-cols-4 gap-3 mb-4">
                                {areaData.map((area, index) => (
                                    <div
                                        key={area.name}
                                        className={`p-4 ${area.color} rounded-lg cursor-pointer transform transition-all duration-200 hover:scale-105 hover:shadow-lg ${selectedArea === area.name ? 'ring-2 ring-blue-500 scale-105' : ''
                                            }`}
                                        onClick={() => setSelectedArea(selectedArea === area.name ? null : area.name)}
                                        title={`${area.name}: ${area.population.toLocaleString()} people`}
                                    >
                                        <div className="text-white text-sm font-semibold text-center">
                                            {area.name}
                                        </div>
                                        <div className="text-white text-xs text-center mt-1">
                                            {(area.population / 1000).toFixed(0)}K
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Area Details */}
                            {selectedArea && (
                                <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                                    {(() => {
                                        const area = areaData.find(a => a.name === selectedArea);
                                        return (
                                            <div>
                                                <h4 className="font-bold text-gray-800 mb-2">{area.name}</h4>
                                                <p className="text-sm text-gray-700">Population: <strong>{area.population.toLocaleString()}</strong></p>
                                                <p className="text-sm text-gray-700">Density: <strong>{Math.round(area.density * 100)}%</strong></p>
                                            </div>
                                        );
                                    })()}
                                </div>
                            )}

                            {/* Population Bar Chart */}
                            <div className="mt-6 h-64">
                                <h4 className="text-lg font-semibold mb-3 text-gray-700">Population Distribution</h4>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={populationChartData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis
                                            dataKey="area"
                                            angle={-45}
                                            textAnchor="end"
                                            height={80}
                                            fontSize={10}
                                        />
                                        <YAxis />
                                        <Tooltip
                                            formatter={(value, name) => [
                                                name === 'population' ? `${value}K people` : `${value}%`,
                                                name === 'population' ? 'Population' : 'Density'
                                            ]}
                                        />
                                        <Bar dataKey="population" fill="#ef4444" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                                <p className="text-sm text-gray-700">
                                    <strong>Highest Density:</strong> Civil Lines, Cantonment, Railway Station
                                </p>
                                <p className="text-sm text-gray-700 mt-1">
                                    <strong>Total Population:</strong> ~9.8 Lakh (2023 est.)
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Traffic Heat Map with Time Chart */}
                    <div className="bg-white rounded-lg shadow-lg p-6 border">
                        <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                            <div className="w-4 h-4 bg-blue-500 rounded-full mr-3"></div>
                            Traffic Density by Time
                        </h3>

                        {/* Traffic Time Chart */}
                        <div className="h-64 mb-6">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={trafficData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis
                                        dataKey="time"
                                        angle={-45}
                                        textAnchor="end"
                                        height={60}
                                        fontSize={10}
                                    />
                                    <YAxis />
                                    <Tooltip
                                        formatter={(value) => [`${value}%`, 'Traffic Level']}
                                        labelFormatter={(label) => `Time: ${label}`}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="traffic"
                                        stroke="#2563eb"
                                        strokeWidth={3}
                                        dot={{ fill: '#2563eb', strokeWidth: 2, r: 4 }}
                                        activeDot={{ r: 6, fill: '#ef4444' }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Current Traffic Status */}
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="bg-red-100 p-3 rounded-lg">
                                <h4 className="font-semibold text-red-800">Peak Morning</h4>
                                <p className="text-sm text-red-600">8-10 AM</p>
                                <p className="text-xs text-red-500">85% congestion</p>
                            </div>
                            <div className="bg-red-100 p-3 rounded-lg">
                                <h4 className="font-semibold text-red-800">Peak Evening</h4>
                                <p className="text-sm text-red-600">5-7 PM</p>
                                <p className="text-xs text-red-500">90% congestion</p>
                            </div>
                        </div>

                        {/* Legend */}
                        <div className="flex justify-between items-center text-sm text-gray-600 mb-4">
                            <span>Light Traffic</span>
                            <div className="flex space-x-2">
                                <div className="w-4 h-4 bg-blue-200 rounded"></div>
                                <div className="w-4 h-4 bg-blue-300 rounded"></div>
                                <div className="w-4 h-4 bg-yellow-400 rounded"></div>
                                <div className="w-4 h-4 bg-red-400 rounded"></div>
                                <div className="w-4 h-4 bg-red-600 rounded"></div>
                            </div>
                            <span>Heavy Traffic</span>
                        </div>

                        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-700">
                                <strong>Most Congested:</strong> CB Ganj, Pilibhit Road, Station Road
                            </p>
                            <p className="text-sm text-gray-700 mt-1">
                                <strong>Best Travel Times:</strong> 6-7 AM, 10 AM-4 PM, After 9 PM
                            </p>
                            <p className="text-sm text-gray-700 mt-1">
                                <strong>Average Speed:</strong> 15 km/h (peak), 35 km/h (off-peak)
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
};